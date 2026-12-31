// Password generation with the browser's own crypto, plus a plain strength estimate.
// Nothing is stored and nothing leaves the page.

const SETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    digits: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{}<>?/',
};

const AMBIGUOUS = 'Il1Oo0';

function randomIndexes(count, n) {
    const out = [];
    if (n <= 0) return out;
    const limit = Math.floor(4294967296 / n) * n;
    while (out.length < count) {
        const buf = new Uint32Array(count * 2);
        crypto.getRandomValues(buf);
        for (let i = 0; i < buf.length && out.length < count; i++) {
            if (buf[i] < limit) out.push(buf[i] % n);
        }
    }
    return out;
}

export function alphabetFor(opts) {
    let out = '';
    if (opts.upper) out += SETS.upper;
    if (opts.lower) out += SETS.lower;
    if (opts.digits) out += SETS.digits;
    if (opts.symbols) out += SETS.symbols;
    if (opts.avoidAmbiguous) {
        out = out
            .split('')
            .filter((c) => AMBIGUOUS.indexOf(c) === -1)
            .join('');
    }
    return out;
}

export function generate(opts) {
    const sets = [];
    if (opts.upper) sets.push(SETS.upper);
    if (opts.lower) sets.push(SETS.lower);
    if (opts.digits) sets.push(SETS.digits);
    if (opts.symbols) sets.push(SETS.symbols);
    if (sets.length === 0) {
        return { ok: false, error: 'اختار نوع حروف واحد على الأقل' };
    }

    const length = Math.max(4, Math.min(64, Math.round(Number(opts.length) || 16)));
    const pool = alphabetFor(opts);
    const chars = [];

    // One character from every type that was picked, so the result always uses them all.
    const clean = sets.map((set) =>
        opts.avoidAmbiguous
            ? set.split('').filter((c) => AMBIGUOUS.indexOf(c) === -1).join('')
            : set,
    );
    for (let i = 0; i < clean.length && chars.length < length; i++) {
        const set = clean[i];
        if (!set) continue;
        chars.push(set[randomIndexes(1, set.length)[0]]);
    }

    const rest = randomIndexes(length - chars.length, pool.length);
    for (let i = 0; i < rest.length; i++) chars.push(pool[rest[i]]);

    // Shuffle so the guaranteed characters are not stuck at the front.
    const order = randomIndexes(chars.length, chars.length);
    const shuffled = chars.map((c, i) => ({ c: c, k: order[i] }));
    shuffled.sort((a, b) => a.k - b.k);

    const password = shuffled.map((item) => item.c).join('');
    return { ok: true, password: password, pool: pool.length, strength: strengthOf(password, pool.length) };
}

export function strengthOf(password, poolSize) {
    const bits = Math.round(password.length * Math.log2(poolSize || 1));
    let label;
    let tone;
    if (bits < 40) {
        label = 'ضعيف';
        tone = 'weak';
    } else if (bits < 60) {
        label = 'مقبول';
        tone = 'fair';
    } else if (bits < 80) {
        label = 'قوي';
        tone = 'strong';
    } else {
        label = 'قوي جدًا';
        tone = 'very';
    }
    return { bits: bits, label: label, tone: tone, percent: Math.max(4, Math.min(100, Math.round((bits / 100) * 100))) };
}
