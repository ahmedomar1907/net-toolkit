// How long a file takes to cross a link: bytes to bits, divided by the line rate.
// Units match the units tool exactly: GB is 1000 MB, GiB is 1024 MiB. Two tools
// on the same site may not disagree about what a GB is.

export const SIZE_UNITS = {
    KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12,
    KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3, TiB: 1024 ** 4,
};
export const SPEED_UNITS = { Kbps: 1e3, Mbps: 1e6, Gbps: 1e9, 'MB/s': 8e6 };

export function parseNumber(text) {
    const raw = String(text == null ? '' : text).trim().replace(/,/g, '');
    if (!raw) return { ok: false, error: 'اكتب رقم، زي 4 أو 1.5' };
    if (!/^\d*\.?\d+$/.test(raw)) return { ok: false, error: '"' + text + '" مش رقم' };
    const value = Number(raw);
    if (!isFinite(value)) return { ok: false, error: '"' + text + '" مش رقم' };
    if (value <= 0) return { ok: false, error: 'الرقم لازم يكون أكبر من صفر' };
    return { ok: true, value: value };
}

export function formatDuration(seconds) {
    if (!isFinite(seconds) || seconds < 0) return '-';
    if (seconds < 1) return Math.round(seconds * 1000) + ' ms';
    if (seconds < 60) return (Math.round(seconds * 10) / 10).toString().replace(/\.0$/, '') + ' s';
    const totalSeconds = Math.round(seconds);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const parts = [];
    if (h) parts.push(h + ' h');
    if (m) parts.push(m + ' min');
    if (s || parts.length === 0) parts.push(s + ' s');
    return parts.join(' ');
}

export function transferTime(input) {
    // Both fields are checked before returning, so the second mistake is
    // visible while the first one is still on screen.
    const size = parseNumber(input.size);
    const speed = parseNumber(input.speed);
    const sizeFactor = SIZE_UNITS[input.sizeUnit];
    const speedFactor = SPEED_UNITS[input.speedUnit];
    const errors = [];
    if (!size.ok) errors.push({ field: 'size', error: size.error });
    if (!sizeFactor) errors.push({ field: 'size', error: 'اختار وحدة حجم' });
    if (!speed.ok) errors.push({ field: 'speed', error: speed.error });
    if (!speedFactor) errors.push({ field: 'speed', error: 'اختار وحدة سرعة' });
    if (errors.length) return { ok: false, field: errors[0].field, error: errors[0].error, errors: errors };

    const bytes = size.value * sizeFactor;
    const bitsPerSecond = speed.value * speedFactor;
    const seconds = (bytes * 8) / bitsPerSecond;
    // Real links carry protocol overhead, so plan for about 85% of the line rate.
    const realistic = seconds / 0.85;

    return {
        ok: true,
        seconds: seconds,
        theoretical: formatDuration(seconds),
        realistic: formatDuration(realistic),
        bytes: bytes,
        perSecond: bitsPerSecond,
        sizeText: size.value + ' ' + input.sizeUnit,
        speedText: speed.value + ' ' + input.speedUnit,
    };
}
