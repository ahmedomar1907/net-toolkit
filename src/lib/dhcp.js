// DHCP scope maths: how many addresses the pool really has after the range and
// the exclusions, and whether the range sits inside the subnet at all.
// Exclusions are merged before they are counted, so two ranges that overlap are
// counted once, the way the DHCP server sees them.
import { parseAddress, parseMask } from './subnet.js';

// Counts inside a sentence are written with Arabic-Indic digits, like the rest
// of the page.
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ar = (value) => String(value).replace(/[0-9]/g, (digit) => AR_DIGITS[Number(digit)]);

export function ipFromNumber(n) {
    const v = n >>> 0;
    return [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255].join('.');
}

function parseExclusion(part) {
    const text = String(part).trim();
    if (!text) return { ok: true, empty: true };
    const dash = text.split(/[-–]/).map((piece) => piece.trim());
    if (dash.length === 2) {
        const from = parseAddress(dash[0]);
        const to = parseAddress(dash[1]);
        if (!from.ok || !to.ok) return { ok: false, error: 'الاستثناء "' + text + '" غلط: لازم عنوانين بينهم شرطة، زي 192.168.1.10-192.168.1.15' };
        if (from.value > to.value) return { ok: false, error: 'الاستثناء "' + text + '": البداية بعد النهاية.' };
        return { ok: true, from: from.value, to: to.value };
    }
    const one = parseAddress(text);
    if (!one.ok) return { ok: false, error: 'الاستثناء "' + text + '" غلط: ' + one.error };
    return { ok: true, from: one.value, to: one.value };
}

// Overlapping or touching ranges become one, so the count is the number of
// addresses that are excluded, not the sum of what was typed.
function mergeRanges(ranges) {
    const sorted = ranges.slice().sort((a, b) => a.from - b.from);
    const merged = [];
    sorted.forEach((range) => {
        const last = merged[merged.length - 1];
        if (last && range.from <= last.to + 1) {
            last.to = Math.max(last.to, range.to);
            last.parts.push(range.text);
        } else {
            merged.push({ from: range.from, to: range.to, parts: [range.text] });
        }
    });
    return merged.map((range) => ({
        from: range.from,
        to: range.to,
        count: range.to - range.from + 1,
        parts: range.parts,
        text: ipFromNumber(range.from) === ipFromNumber(range.to)
            ? ipFromNumber(range.from)
            : ipFromNumber(range.from) + '-' + ipFromNumber(range.to),
    }));
}

export function planScope({ network, start, end, exclusions, gateway }) {
    // Every field is checked and every problem is returned together: fixing the
    // first one should not just reveal the next.
    const errors = [];
    const add = (field, error) => errors.push({ field: field, error: error });

    const netText = String(network || '').trim();
    const slash = netText.indexOf('/');
    const baseText = slash >= 0 ? netText.slice(0, slash).trim() : netText;
    const maskText = slash >= 0 ? netText.slice(slash).trim() : '/24';

    let netInt = 0;
    let broadcast = 0;
    let firstHost = 0;
    let lastHost = 0;
    let usableHosts = 0;
    let prefix = 24;
    let networkOk = false;

    if (!netText) {
        add('network', 'اكتب الشبكة ومعاها prefix، زي 192.168.1.0/24');
    } else {
        const base = parseAddress(baseText);
        const mask = parseMask(maskText);
        if (!base.ok) add('network', base.error);
        else if (!mask.ok) add('network', mask.error);
        else if (mask.prefix > 30) add('network', 'prefix /' + mask.prefix + ' مش فيه مكان لمدى DHCP كامل. أقل حاجة /30.');
        else {
            prefix = mask.prefix;
            const size = Math.pow(2, 32 - prefix);
            netInt = Math.floor(base.value / size) * size;
            broadcast = netInt + size - 1;
            firstHost = netInt + 1;
            lastHost = broadcast - 1;
            usableHosts = size - 2;
            networkOk = true;
        }
    }

    const startText = String(start || '').trim();
    const endText = String(end || '').trim();
    const startAddr = startText ? parseAddress(startText) : null;
    const endAddr = endText ? parseAddress(endText) : null;

    if (!startText) add('start', 'اكتب أول عنوان في المدى.');
    else if (!startAddr.ok) add('start', startAddr.error);
    if (!endText) add('end', 'اكتب آخر عنوان في المدى.');
    else if (!endAddr.ok) add('end', endAddr.error);

    if (networkOk) {
        if (startAddr && startAddr.ok && (startAddr.value < firstHost || startAddr.value > lastHost)) {
            add('start', 'أول عنوان برّه مدى الشبكة. أول عنوان متاح ' + ipFromNumber(firstHost) + ' وآخر عنوان ' + ipFromNumber(lastHost));
        }
        if (endAddr && endAddr.ok && (endAddr.value < firstHost || endAddr.value > lastHost)) {
            add('end', 'آخر عنوان برّه مدى الشبكة. أول عنوان متاح ' + ipFromNumber(firstHost) + ' وآخر عنوان ' + ipFromNumber(lastHost));
        }
        if (startAddr && startAddr.ok && endAddr && endAddr.ok && startAddr.value > endAddr.value) {
            add('end', 'آخر عنوان في المدى لازم يكون بعد أول عنوان.');
        }
    }

    const gatewayText = String(gateway || '').trim();
    const gw = gatewayText ? parseAddress(gatewayText) : null;
    if (gatewayText && !gw.ok) add('gateway', gw.error);

    const rawExclusions = String(exclusions || '').split(/[,،\n]+/).map((part) => part.trim()).filter(Boolean);
    const parsedExclusions = [];
    for (const raw of rawExclusions) {
        const parsed = parseExclusion(raw);
        if (!parsed.ok) { add('exclusions', parsed.error); break; }
        parsedExclusions.push({ raw: raw, parsed: parsed });
    }

    if (errors.length) {
        return { ok: false, field: errors[0].field, error: errors[0].error, errors: errors };
    }

    const scopeSize = endAddr.value - startAddr.value + 1;
    const excluded = [];
    const warnings = [];
    const inside = [];
    for (const row of parsedExclusions) {
        const raw = row.raw;
        const parsed = row.parsed;
        if (parsed.empty) continue;
        if (parsed.to < netInt || parsed.from > broadcast) {
            warnings.push('الاستثناء ' + raw + ' برّه الشبكة ' + ipFromNumber(netInt) + '/' + prefix + ' خالص، مش مؤثر على المدى.');
            excluded.push({ text: raw, count: 0, note: 'برّه الشبكة' });
            continue;
        }
        const from = Math.max(parsed.from, startAddr.value);
        const to = Math.min(parsed.to, endAddr.value);
        if (to < from) {
            warnings.push('الاستثناء ' + raw + ' برّه المدى ' + ipFromNumber(startAddr.value) + '-' + ipFromNumber(endAddr.value) + '، مش مؤثر على المدى.');
            excluded.push({ text: raw, count: 0, note: 'برّه المدى' });
            continue;
        }
        const clipped = from !== parsed.from || to !== parsed.to;
        if (clipped) {
            warnings.push('الاستثناء ' + raw + ' جزء منه برّه المدى، وحسبنا الجزء اللي جوه بس.');
        }
        inside.push({ from: from, to: to, text: raw });
        excluded.push({ text: raw, count: to - from + 1, note: clipped ? 'جزء منه برّه المدى' : null });
    }

    const ranges = mergeRanges(inside);
    const excludedCount = ranges.reduce((sum, range) => sum + range.count, 0);
    const overlapMerged = inside.length - ranges.length;
    if (overlapMerged > 0) {
        const typedTotal = parsedExclusions.reduce((sum, row) => sum + (row.parsed.to - row.parsed.from + 1), 0);
        warnings.push(
            'في استثناءات متراكبة، فاتحسبت مرة واحدة. مجموع اللي كتبته ' + ar(typedTotal) + ' عنوان (باللي برّه المدى كمان، وده مقصود)، '
            + 'واللي اتشال فعلاً من المدى ' + ar(excludedCount) + ' عنوان.'
        );
    }

    let gatewayNote = null;
    if (gatewayText && gw && gw.ok) {
        if (gw.value < netInt || gw.value > broadcast) {
            gatewayNote = 'الـgateway برّه الشبكة دي.';
        } else if (gw.value >= startAddr.value && gw.value <= endAddr.value) {
            gatewayNote = 'الـgateway جوه المدى، والأفضل تحطه برّه المدى أو تستثنيه عشان مايتوزعش على جهاز.';
        }
    }

    const available = Math.max(0, scopeSize - excludedCount);

    return {
        ok: true,
        result: {
            network: ipFromNumber(netInt) + '/' + prefix,
            mask: ipFromNumber(prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0),
            prefix,
            broadcast: ipFromNumber(broadcast),
            firstHost: ipFromNumber(firstHost),
            lastHost: ipFromNumber(lastHost),
            usableHosts,
            start: ipFromNumber(startAddr.value),
            end: ipFromNumber(endAddr.value),
            scopeSize,
            excluded,
            ranges,
            warnings,
            excludedCount,
            available,
            percent: usableHosts ? Math.round((available / usableHosts) * 100) : 0,
            gateway: gatewayText || null,
            gatewayNote,
        },
    };
}
