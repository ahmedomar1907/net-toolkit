// Twisted-pair wiring, the way it is printed on the crimper and on the wall
// socket. T568B is the one most networks are wired to; T568A is the other
// standard, and a cable with one of each at its ends is a crossover.

export const PAIRS = [
    { pin: 1, a: 'أبيض/أخضر', b: 'أبيض/برتقالي', pair: '2' },
    { pin: 2, a: 'أخضر', b: 'برتقالي', pair: '2' },
    { pin: 3, a: 'أبيض/برتقالي', b: 'أبيض/أخضر', pair: '3' },
    { pin: 4, a: 'أزرق', b: 'أزرق', pair: '1' },
    { pin: 5, a: 'أبيض/أزرق', b: 'أبيض/أزرق', pair: '1' },
    { pin: 6, a: 'برتقالي', b: 'أخضر', pair: '3' },
    { pin: 7, a: 'أبيض/بني', b: 'أبيض/بني', pair: '4' },
    { pin: 8, a: 'بني', b: 'بني', pair: '4' },
];

export const CABLE_NOTES = [
    {
        title: 'كابل مستقيم (straight-through)',
        line: 'نفس الترتيب على الطرفين، T568B في الاتنين في الغالب. ده الكابل اللي بيوصّل جهاز بسويتش أو راوتر.',
    },
    {
        title: 'كابل معكوس (crossover)',
        line: 'طرف T568A والطرف التاني T568B، فبيتبدّل ١ مع ٣ و٢ مع ٦. كان لازم زمان بين جهازين متشابهين (سويتش لسويتش، جهاز لجهاز).',
    },
    {
        title: 'المسافة والسرعة',
        line: 'الكابل المجدول بيمشي ١٠٠ متر كحد أقصى. Cat5e بيدي جيجا، وCat6/6a بيدوا ١٠ جيجا لمسافات أقصر. ١٠٠ ميجا بتشتغل على سنين ١ و٢ و٣ و٦ بس، والجيجا على الأربع أزواج.',
    },
    {
        title: 'PoE',
        line: 'الباور بييجي على الأزواج ٤-٥ و٧-٨ (Alternative B) أو ١-٢ و٣-٦ (Alternative A)، عشان كده الكابل لازم يكون كامل الأزواج ومش مجهّز ناقص.',
    },
];
