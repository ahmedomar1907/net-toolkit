// Storage and data-rate conversions. Decimal units (kB, MB) and binary units
// (KiB, MiB) are kept apart on purpose, because that gap is where the 931 GB
// drive comes from.

export const DATA_UNITS = [
    { id: 'bit', label: 'bit', ar: 'بت', factor: 1 / 8, family: 'decimal' },
    { id: 'byte', label: 'byte (B)', ar: 'بايت', factor: 1, family: 'decimal' },
    { id: 'kB', label: 'kB (1000 B)', ar: 'كيلوبايت عشري', factor: 1e3, family: 'decimal' },
    { id: 'MB', label: 'MB (1000 kB)', ar: 'ميجابايت عشري', factor: 1e6, family: 'decimal' },
    { id: 'GB', label: 'GB (1000 MB)', ar: 'جيجابايت عشري', factor: 1e9, family: 'decimal' },
    { id: 'TB', label: 'TB (1000 GB)', ar: 'تيرابايت عشري', factor: 1e12, family: 'decimal' },
    { id: 'KiB', label: 'KiB (1024 B)', ar: 'كيبي بايت', factor: 1024, family: 'binary' },
    { id: 'MiB', label: 'MiB (1024 KiB)', ar: 'ميبي بايت', factor: 1024 ** 2, family: 'binary' },
    { id: 'GiB', label: 'GiB (1024 MiB)', ar: 'جيبي بايت', factor: 1024 ** 3, family: 'binary' },
    { id: 'TiB', label: 'TiB (1024 GiB)', ar: 'تيبي بايت', factor: 1024 ** 4, family: 'binary' },
];

export const SPEED_UNITS = [
    { id: 'bps', label: 'bit/s', ar: 'بت في الثانية', factor: 1 },
    { id: 'Kbps', label: 'Kbps', ar: 'كيلوبت', factor: 1e3 },
    { id: 'Mbps', label: 'Mbps', ar: 'ميجابت', factor: 1e6 },
    { id: 'Gbps', label: 'Gbps', ar: 'جيجابت', factor: 1e9 },
    { id: 'MBps', label: 'MB/s', ar: 'ميجابايت في الثانية', factor: 8e6 },
];

export function formatNumber(value) {
    if (!isFinite(value)) return '-';
    if (value === 0) return '0';
    const abs = Math.abs(value);
    // Never scientific notation: a full number with separators, and words only
    // when the digits would run off the card.
    if (abs >= 1e15) return (value / 1e12).toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' تريليون';
    if (abs >= 1000) return Math.round(value).toLocaleString('en-US');
    if (abs >= 1) return String(Math.round(value * 1000) / 1000);
    if (abs >= 1e-6) return String(Math.round(value * 1e6) / 1e6);
    return 'أقل من 0.000001';
}

export function convertData(value, unitId) {
    const unit = DATA_UNITS.find((item) => item.id === unitId);
    if (!unit) return { ok: false, error: 'اختار وحدة' };
    const bytes = value * unit.factor;
    const rows = DATA_UNITS.map((item) => ({
        id: item.id,
        label: item.label,
        ar: item.ar,
        family: item.family,
        value: formatNumber(bytes / item.factor),
    }));
    return { ok: true, rows: rows, bytes: bytes };
}

export function convertSpeed(value, unitId) {
    const unit = SPEED_UNITS.find((item) => item.id === unitId);
    if (!unit) return { ok: false, error: 'اختار وحدة' };
    const bitsPerSecond = value * unit.factor;
    const rows = SPEED_UNITS.map((item) => ({
        id: item.id,
        label: item.label,
        ar: item.ar,
        value: formatNumber(bitsPerSecond / item.factor),
    }));
    return { ok: true, rows: rows, bitsPerSecond: bitsPerSecond };
}

export function parseAmount(text) {
    const raw = String(text == null ? '' : text).trim().replace(/,/g, '');
    if (!raw) return { ok: false, error: 'اكتب رقم، زي 1.5' };
    if (!/^\d*\.?\d+$/.test(raw)) return { ok: false, error: '"' + text + '" مش رقم' };
    const value = Number(raw);
    if (!isFinite(value) || value < 0) return { ok: false, error: 'اكتب رقم صفر أو أكبر' };
    return { ok: true, value: value };
}
