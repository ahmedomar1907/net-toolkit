// IPv4 <-> binary / hex / decimal helpers for the converter page.

function toIp(octets) {
    return octets.join('.');
}

export function parseIp(text) {
    const t = String(text == null ? '' : text).trim();
    if (!t) return { ok: false, error: 'العنوان غلط: اكتب عنوان زي 192.168.1.10' };
    const parts = t.split('.');
    if (parts.length !== 4) return { ok: false, error: 'العنوان غلط: أربع أرقام بينهم نقط، زي 192.168.1.10' };
    const octets = [];
    for (const p of parts) {
        if (!/^\d{1,3}$/.test(p)) return { ok: false, error: 'العنوان غلط: "' + p + '" مش رقم' };
        if (p.length > 1 && p.charAt(0) === '0') return { ok: false, error: 'العنوان غلط: شيل الصفر اللي في أول "' + p + '"' };
        const v = Number(p);
        if (v > 255) return { ok: false, error: 'العنوان غلط: ' + p + ' برّه المدى (0-255)' };
        octets.push(v);
    }
    return { ok: true, octets: octets };
}

export function parseBits(text) {
    const raw = String(text == null ? '' : text).trim();
    if (!raw) return { ok: false, error: 'اكتب 32 بت، زي 11000000.10101000.00000001.00001010' };
    if (!/^[01.\s]+$/.test(raw)) return { ok: false, error: 'البيناري أصفار وآحاد بس' };
    const bits = raw.replace(/[.\s]/g, '');
    if (bits.length !== 32) return { ok: false, error: 'لازم 32 بت، فيه ' + bits.length };
    const octets = [];
    for (let i = 0; i < 32; i += 8) octets.push(parseInt(bits.slice(i, i + 8), 2));
    return { ok: true, octets: octets, bits: bits };
}

export function octetRows(octets) {
    return octets.map((value, index) => ({
        position: index + 1,
        decimal: String(value),
        binary: value.toString(2).padStart(8, '0'),
        hex: value.toString(16).toUpperCase().padStart(2, '0'),
    }));
}

export function fullBinary(octets) {
    return octets.map((v) => v.toString(2).padStart(8, '0')).join('.');
}

export function fullHex(octets) {
    return octets.map((v) => v.toString(16).toUpperCase().padStart(2, '0')).join('.');
}

export function decimalValue(octets) {
    return octets.reduce((total, v) => total * 256 + v, 0) >>> 0;
}

export function prefixOk(text) {
    const t = String(text == null ? '' : text).trim().replace(/^\//, '');
    if (!/^\d{1,2}$/.test(t)) return { ok: false, error: 'CIDR من 0 إلى 32' };
    const prefix = Number(t);
    if (prefix > 32) return { ok: false, error: 'CIDR من 0 إلى 32' };
    return { ok: true, prefix: prefix };
}

export function ipFromBits(bits) {
    const octets = [];
    for (let i = 0; i < 32; i += 8) octets.push(parseInt(bits.slice(i, i + 8), 2));
    return toIp(octets);
}
