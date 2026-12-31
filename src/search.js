// One index over everything the site knows: tools, sections, guides, error
// codes, ports and links. It is built once at load and searched in memory.
import { SECTIONS, SECTION_OF, TOOLS } from './sections.js';
import { GUIDES } from './data/data-guides.js';
import { WINDOWS_ERRORS } from './data/data-errors.js';
import { PORTS } from './data/data.js';
import { LINK_GROUPS } from './data/data-links.js';

const ARABIC_MARKS = /[\u064B-\u0652\u0670\u0640]/g;

// Words people say out loud in Arabic for a tool that is named in English.
// They are mapped to the English word, so «سبنت» and subnet are one search.
const TRANSLIT = {
    'سبنت': 'subnet', 'سابنت': 'subnet', 'سب نت': 'subnet',
    'بورت': 'port', 'بورتات': 'ports', 'بورث': 'port',
    'هاش': 'hash', 'هاشات': 'hash',
    'بيناري': 'binary', 'بناري': 'binary', 'هيكس': 'hex', 'هيكسا': 'hex',
    'كات': 'cat', 'كابل': 'cable', 'كيبل': 'cable', 'كيبلات': 'cable',
    'واي': 'wifi', 'فاي': 'wifi', 'وايفاي': 'wifi',
    'راوتر': 'router', 'سويتش': 'switch', 'سيرفر': 'server', 'جيتواي': 'gateway',
    'ماسك': 'mask', 'باسورد': 'password', 'باسوورد': 'password',
    'دومين': 'domain', 'فايروول': 'firewall', 'لوج': 'log', 'لوجز': 'log',
    'وحدات': 'units', 'وحدة': 'units', 'ترميز': 'url', 'رابط': 'url', 'لينك': 'link',
    'اوامر': 'command', 'اكواد': 'error', 'كود': 'error', 'امتحان': 'quiz', 'امتحانات': 'quiz',
    'قنوات': 'channel', 'تشخيص': 'troubleshooting', 'اعطال': 'guides', 'عطل': 'guides',
    'بينج': 'ping', 'دي': 'dns', 'ان': 'dns', 'اس': 'dns',
};

export function translit(text) {
    const words = normalize(text).split(' ').filter(Boolean);
    return words.map((word) => TRANSLIT[word] || word).join(' ');
}

// One edit apart: a typo should still find the tool. Longer words get two.
function distance(a, b, limit) {
    if (Math.abs(a.length - b.length) > limit) return limit + 1;
    let twoBack = null;
    let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i += 1) {
        const current = [i];
        let best = i;
        for (let j = 1; j <= b.length; j += 1) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
            // A swapped pair is one slip of the fingers, not two.
            if (twoBack && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                current[j] = Math.min(current[j], twoBack[j - 2] + 1);
            }
            if (current[j] < best) best = current[j];
        }
        if (best > limit) return limit + 1;
        twoBack = previous;
        previous = current;
    }
    return previous[b.length];
}

export function normalize(text) {
    return String(text == null ? '' : text)
        .toLowerCase()
        .replace(ARABIC_MARKS, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/\s+/g, ' ')
        .trim();
}

function entry(kind, kindAr, title, sub, route, extra = {}) {
    return {
        kind,
        kindAr,
        title,
        sub,
        route,
        external: Boolean(extra.external),
        code: extra.code || '',
        haystack: normalize([title, sub, extra.terms].filter(Boolean).join(' ')),
    };
}

let cache = null;

export function buildIndex() {
    if (cache) return cache;
    const items = [];

    // A result is labelled by the section it opens in: a reference is not a
    // tool, and a quiz is not one either.
    const KIND_AR = { tools: 'أداة', training: 'تدريب', reference: 'مرجع' };
    Object.keys(TOOLS).forEach((key) => {
        const tool = TOOLS[key];
        const kindAr = KIND_AR[SECTION_OF[key]] || 'أداة';
        items.push(entry('tool', kindAr, tool.ar, tool.short, '/' + key, { terms: tool.en + ' ' + (tool.terms || '') }));
    });

    SECTIONS.forEach((section) => {
        items.push(entry('section', 'قسم', section.ar, section.line, section.path || '/section/' + section.key, { terms: section.en }));
    });

    GUIDES.forEach((guide) => {
        items.push(entry('guide', 'دليل', guide.title, guide.summary, '/guide/' + guide.id, { terms: guide.en }));
    });

    WINDOWS_ERRORS.forEach((code) => {
        items.push(entry('code', 'كود', code.code, code.title, '/errors?q=' + encodeURIComponent(code.code), { code: code.code, terms: code.title }));
    });

    PORTS.forEach((port) => {
        items.push(entry('port', 'بورت', String(port.port) + ' · ' + port.service, port.ar, '/ports?q=' + encodeURIComponent(String(port.port)), { terms: port.proto }));
    });

    LINK_GROUPS.forEach((group) => {
        group.items.forEach((item) => {
            items.push(entry('link', 'لينك', item.name, item.desc || group.name, item.url, { external: true, terms: group.name }));
        });
    });

    cache = items;
    return items;
}

// Nothing matched exactly: offer the closest tools by shared prefix, and the
// three everyone opens when even that fails.
export function suggest(query, limit = 3) {
    const all = buildIndex();
    const term = normalize(query).replace(/\s/g, '');
    if (term) {
        const scored = [];
        all.forEach((item) => {
            if (item.kind !== 'tool' && item.kind !== 'guide' && item.kind !== 'code') return;
            let best = 0;
            item.haystack.split(' ').forEach((word) => {
                let n = 0;
                while (n < word.length && n < term.length && word[n] === term[n]) n += 1;
                if (n > best) best = n;
            });
            if (best >= 2) scored.push({ item, best });
        });
        scored.sort((a, b) => b.best - a.best);
        if (scored.length) return scored.slice(0, limit).map((row) => row.item);
    }
    return ['/subnet', '/ports', '/errors']
        .map((route) => all.find((item) => item.route === route))
        .filter(Boolean)
        .slice(0, limit);
}

const KIND_BOOST = { tool: 4, code: 3, port: 2, guide: 1, section: 0, link: 0 };

function scoreOf(item, term, raw) {
    const words = term.split(' ').filter(Boolean);
    const flat = term.replace(/\s/g, '');
    let score = KIND_BOOST[item.kind] || 0;
    for (const word of words) {
        const at = item.haystack.indexOf(word);
        if (at < 0) return -1;
        score += at === 0 ? 6 : 2;
        if (item.haystack.startsWith(word)) score += 2;
    }
    // The tool called exactly that beats a page that happens to mention it.
    if (words.length === 1 && item.haystack.split(' ').some((word) => word === words[0])) score += 8;
    // A code the visitor is typing goes above the prose that shares its letters:
    // "ERR" should land on ERR_CONNECTION_REFUSED, not on "Error 651".
    if (item.code && raw.length >= 3 && item.code.startsWith(raw)) score += 6;
    else if (item.code && flat.length >= 3 && /_|^0x/.test(item.code) && normalize(item.code).startsWith(flat)) score += 3;
    return score;
}

export function search(query) {
    const term = normalize(query);
    if (!term) return [];
    const raw = String(query).trim();
    const variants = [term];
    const spelled = translit(term);
    if (spelled !== term) variants.push(spelled);

    const scored = [];
    buildIndex().forEach((item) => {
        let best = -1;
        variants.forEach((variant) => {
            const score = scoreOf(item, variant, raw);
            if (score > best) best = score;
        });
        if (best >= 0) scored.push({ item, score: best });
    });

    // "بورت 99999" is a tool plus a value: if the whole phrase matches nothing,
    // search the words that are not numbers.
    if (!scored.length) {
        const letters = term.split(' ').filter((word) => word && !/^\d+$/.test(word)).join(' ');
        if (letters && letters !== term) {
            const sub = search(letters);
            if (sub.length) return sub;
        }
    }

    // Nothing matched as written: look for the nearest words in the index, so a
    // letter out of place, or two swapped, still lands on the tool.
    if (!scored.length && term.length >= 3) {
        const words = term.split(' ').filter(Boolean);
        const limitFor = (word) => (word.length >= 6 ? 2 : word.length >= 4 ? 1 : 0);
        buildIndex().forEach((item) => {
            const hayWords = item.haystack.split(' ').filter((word) => word.length >= 3);
            let total = 0;
            for (const word of words) {
                const limit = limitFor(word);
                let best = limit + 1;
                hayWords.forEach((candidate) => {
                    const d = distance(word, candidate, limit);
                    if (d < best) best = d;
                });
                if (best > limit) return;
                total += best;
            }
            scored.push({ item, score: (KIND_BOOST[item.kind] || 0) + 12 - total });
        });
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.length - b.item.title.length);
    return scored.map((row) => row.item);
}
