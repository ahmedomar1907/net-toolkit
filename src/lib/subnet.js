// IPv4 subnet math used by the calculator. Plain JS so the same code runs in the
// page and in the test script.

function numberToIp(n) {
    const v = n >>> 0;
    return [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255].join('.');
}

export function parseAddress(text) {
    const t = String(text == null ? '' : text).trim();
    if (!t) return { ok: false, error: 'العنوان غلط: اكتب عنوان زي 192.168.1.10' };
    if (!/^[0-9.]+$/.test(t)) {
        return { ok: false, error: 'العنوان غلط: أرقام ونقط بس، زي 192.168.1.10' };
    }
    const parts = t.split('.');
    if (parts.length !== 4) {
        return { ok: false, error: 'العنوان غلط: أربع أرقام بينهم نقط، زي 192.168.1.10' };
    }
    for (let i = 0; i < 4; i++) {
        const p = parts[i];
        if (p === '') return { ok: false, error: 'العنوان غلط: نقطتين ورا بعض، أو نقطة في الآخر.' };
        if (!/^\d+$/.test(p)) return { ok: false, error: 'العنوان غلط: "' + p + '" مش رقم.' };
        if (p.length > 1 && p.charAt(0) === '0') {
            return { ok: false, error: 'العنوان غلط: شيل الصفر اللي في أول "' + p + '".' };
        }
        const v = Number(p);
        if (v > 255) return { ok: false, error: 'العنوان غلط: ' + p + ' برّه المدى (0-255).' };
    }
    const nums = parts.map(Number);
    const value = (((nums[0] * 256 + nums[1]) * 256 + nums[2]) * 256 + nums[3]) >>> 0;
    return { ok: true, value: value };
}

export function parseMask(text) {
    const t = String(text == null ? '' : text).trim();
    if (!t) return { ok: false, error: 'CIDR من 0 إلى 32، أو ماسك زي 255.255.255.0' };
    if (t.charAt(0) === '/' || /^\d{1,3}$/.test(t)) {
        const digits = (t.charAt(0) === '/' ? t.slice(1) : t).trim();
        if (!/^\d{1,3}$/.test(digits)) {
            return { ok: false, error: 'prefix أرقام بس من 0 إلى 32، زي /24' };
        }
        const prefix = Number(digits);
        if (prefix > 32) {
            return { ok: false, error: 'prefix /' + digits + ' مش موجود في IPv4: أقصى قيمة 32، يعني /32.' };
        }
        return { ok: true, prefix: prefix };
    }
    const addr = parseAddress(t);
    if (!addr.ok) {
        return { ok: false, error: 'الماسك غلط: أربع أرقام زي 255.255.255.0، أو CIDR زي /24' };
    }
    let prefix = 0;
    let seenZero = false;
    for (let i = 31; i >= 0; i--) {
        const bit = (addr.value >>> i) & 1;
        if (bit === 1) {
            if (seenZero) {
                return { ok: false, error: 'الماسك غلط: بتات الواحد لازم تكون متصلة من الشمال، زي 255.255.255.0' };
            }
            prefix++;
        } else {
            seenZero = true;
        }
    }
    return { ok: true, prefix: prefix };
}

export function calcSubnet(addressText, maskText) {
    const addr = parseAddress(addressText);
    const parsedMask = parseMask(maskText);
    // Both fields are checked before anything is returned, so fixing the
    // address does not just reveal a mask error underneath it.
    const errors = [];
    if (!addr.ok) errors.push({ field: 'address', error: addr.error });
    if (!parsedMask.ok) errors.push({ field: 'mask', error: parsedMask.error });
    if (errors.length) return { ok: false, field: errors[0].field, error: errors[0].error, errors: errors };

    const prefix = parsedMask.prefix;
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const wildcard = (~mask) >>> 0;
    const ip = addr.value;
    const network = (ip & mask) >>> 0;
    const broadcast = (network | wildcard) >>> 0;
    const total = Math.pow(2, 32 - prefix);
    const usable = prefix <= 30 ? total - 2 : prefix === 31 ? 2 : 1;
    const first = prefix <= 30 ? network + 1 : network;
    const last = prefix <= 30 ? broadcast - 1 : broadcast;

    const notes = [];
    if (prefix <= 30) {
        if (ip === network) notes.push('العنوان اللي كتبته هو network address نفسه، ومينفعش يتحط على جهاز.');
        else if (ip === broadcast) notes.push('العنوان اللي كتبته هو broadcast، ومينفعش يتحط على جهاز.');
    }
    if (prefix === 31) notes.push('الشبكة /31 بتتحط بين راوترين على طول (RFC 3021)، فالعنوانين صالحين للاستخدام.');
    if (prefix === 32) notes.push('الـ/32 عنوان واحد بس، زي host route أو loopback.');
    if (prefix === 0) notes.push('/0 معناها كل عناوين IPv4، من 0.0.0.0 إلى 255.255.255.255.');

    return {
        ok: true,
        result: {
            ip: numberToIp(ip),
            prefix: prefix,
            mask: numberToIp(mask),
            wildcard: numberToIp(wildcard),
            network: numberToIp(network),
            broadcast: numberToIp(broadcast),
            first: numberToIp(first),
            last: numberToIp(last),
            usable: usable,
            total: total,
            pointToPoint: prefix === 31,
            singleHost: prefix === 32,
            notes: notes,
        },
    };
}

export function summaryText(result) {
    const lines = [
        'Subnet: ' + result.network + '/' + result.prefix,
        'Mask: ' + result.mask,
        'Wildcard: ' + result.wildcard,
    ];
    if (result.prefix <= 30) {
        lines.push('Network: ' + result.network);
        lines.push('Broadcast: ' + result.broadcast);
        lines.push('Host range: ' + result.first + ' - ' + result.last);
    } else if (result.prefix === 31) {
        // RFC 3021: both addresses of a /31 are host addresses.
        lines.push('Point-to-point (RFC 3021): ' + result.first + ' and ' + result.last);
        lines.push('No network address and no broadcast address on a /31');
    } else {
        lines.push('Single host: ' + result.ip);
    }
    lines.push('Usable hosts: ' + result.usable);
    lines.push('Addresses in subnet: ' + result.total);
    return lines.join('\n');
}
