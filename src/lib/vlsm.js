// VLSM planning: largest requirement first, each block aligned to its own size.

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ar = (value) => String(value).replace(/[0-9]/g, (digit) => AR_DIGITS[Number(digit)]);

function numberToIp(n) {
    const v = n >>> 0;
    return [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255].join('.');
}

function parseIp(text) {
    const t = String(text == null ? '' : text).trim();
    if (!t) return null;
    const parts = t.split('.');
    if (parts.length !== 4) return null;
    let value = 0;
    for (let i = 0; i < 4; i++) {
        const p = parts[i];
        if (!/^\d{1,3}$/.test(p)) return null;
        if (p.length > 1 && p.charAt(0) === '0') return null;
        const v = Number(p);
        if (v > 255) return null;
        value = value * 256 + v;
    }
    return value >>> 0;
}

export function parseNetwork(text) {
    const t = String(text == null ? '' : text).trim();
    if (!t) return { ok: false, error: 'الشبكة غلط: اكتبها بـprefix، زي 192.168.1.0/24' };
    const slash = t.lastIndexOf('/');
    if (slash < 0) return { ok: false, error: 'الشبكة غلط: ضيف prefix، زي 192.168.1.0/24' };
    const addrText = t.slice(0, slash).trim();
    const prefixText = t.slice(slash + 1).trim();
    if (!/^\d{1,2}$/.test(prefixText)) return { ok: false, error: 'CIDR من 0 إلى 32' };
    const prefix = Number(prefixText);
    if (prefix > 32) return { ok: false, error: 'CIDR من 0 إلى 32' };
    const addr = parseIp(addrText);
    if (addr === null) return { ok: false, error: 'العنوان غلط: أربع أرقام بينهم نقط، زي 192.168.1.0' };
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const network = (addr & mask) >>> 0;
    const size = Math.pow(2, 32 - prefix);
    if (addr !== network) {
        return {
            ok: false,
            error: 'الشبكة غلط: ' + addrText + ' عنوان جهاز جوه ' + numberToIp(network) + '/' + prefix + '، مش عنوان الشبكة.',
        };
    }
    return {
        ok: true,
        network: network,
        prefix: prefix,
        size: size,
        broadcast: (network + size - 1) >>> 0,
    };
}

export function planVlsm(baseText, hostTexts) {
    const base = parseNetwork(baseText);
    const errors = [];
    if (!base.ok) errors.push({ field: 'base', error: base.error });
    const needs = [];
    for (let i = 0; i < hostTexts.length; i++) {
        const raw = String(hostTexts[i] == null ? '' : hostTexts[i]).trim();
        if (!raw) { errors.push({ field: 'hosts', error: 'الاحتياج ' + ar(i + 1) + ': اكتب عدد الأجهزة' }); continue; }
        if (!/^\d+$/.test(raw)) { errors.push({ field: 'hosts', error: 'الاحتياج ' + ar(i + 1) + ': عدد الأجهزة لازم رقم صحيح' }); continue; }
        const hosts = Number(raw);
        if (hosts < 1) { errors.push({ field: 'hosts', error: 'الاحتياج ' + ar(i + 1) + ': جهاز واحد على الأقل' }); continue; }
        if (base.ok && hosts > base.size - 2) {
            errors.push({ field: 'hosts', error: 'الاحتياج ' + ar(i + 1) + ': ' + ar(hosts) + ' جهاز مش داخلين في ' + numberToIp(base.network) + '/' + base.prefix });
            continue;
        }
        needs.push({ order: i + 1, hosts: hosts });
    }
    if (!needs.length && !errors.length) errors.push({ field: 'hosts', error: 'ضيف احتياج واحد على الأقل' });
    if (errors.length) return { ok: false, field: errors[0].field, error: errors[0].error, errors: errors };

    needs.sort((a, b) => b.hosts - a.hosts || a.order - b.order);

    let pointer = base.network;
    const rows = [];
    for (const need of needs) {
        const needed = need.hosts + 2;
        const bits = Math.ceil(Math.log2(needed));
        const blockSize = Math.pow(2, bits);
        const prefix = 32 - bits;
        const remainder = pointer % blockSize;
        const start = remainder === 0 ? pointer : pointer + (blockSize - remainder);
        const end = start + blockSize - 1;
        if (end > base.broadcast) {
            const left = base.broadcast - pointer + 1;
            return {
                ok: false,
                field: 'hosts',
                error:
                    'الاحتياج بتاع ' + ar(need.hosts) + ' جهاز محتاج بلوك /' + prefix + ' (' + ar(blockSize) + ' عنوان)، '
                    + 'ومفيش فاضي غير ' + ar(left) + ' عنوان في ' + numberToIp(base.network) + '/' + base.prefix,
            };
        }
        rows.push({
            order: need.order,
            hosts: need.hosts,
            prefix: prefix,
            cidr: numberToIp(start) + '/' + prefix,
            network: numberToIp(start),
            mask: numberToIp(prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0),
            first: numberToIp(start + 1),
            last: numberToIp(end - 1),
            usable: blockSize - 2,
            blockSize: blockSize,
            free: blockSize - 2 - need.hosts,
        });
        pointer = end + 1;
    }

    const used = pointer - base.network;
    const freeSize = base.size - used;
    let nextFree = '';
    if (freeSize > 0) {
        let block = Math.pow(2, Math.floor(Math.log2(freeSize)));
        while (block > 1 && pointer % block !== 0) block = block / 2;
        nextFree = numberToIp(pointer) + '/' + (32 - Math.log2(block));
    }
    return {
        ok: true,
        rows: rows,
        summary: {
            base: numberToIp(base.network) + '/' + base.prefix,
            baseSize: base.size,
            usedSize: used,
            freeSize: freeSize,
            freeFirst: freeSize > 0 ? numberToIp(pointer) : '',
            freeLast: freeSize > 0 ? numberToIp(base.broadcast) : '',
            nextFree: nextFree,
            lastUsed: rows.length ? rows[rows.length - 1].cidr : '',
        },
    };
}
