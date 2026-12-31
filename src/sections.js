// Every tool once: icon, Arabic name, English name, one Arabic line that says
// what it is and who it is for.
export const TOOLS = {
    subnet: { icon: 'subnet', ar: 'حاسبة subnet', en: 'Subnet calculator', short: 'عنوان الشبكة وbroadcast ومدى العناوين وعدد الأجهزة لأي IP. لأي حد بيركّب شبكة أو بيوزّع عناوين.' , terms: 'subnetting CIDR netmask broadcast network address' },
    vlsm: { icon: 'vlsm', ar: 'تقسيم VLSM', en: 'VLSM planner', short: 'تقسّم شبكة واحدة لأقسام بأحجام مختلفة من غير ما تضيّع عناوين. لما الأقسام مش بنفس العدد.' , terms: 'vlsm subnetting variable length blocks' },
    dhcp: { icon: 'dhcp', ar: 'حاسبة DHCP scope', en: 'DHCP scope calculator', short: 'كام عنوان DHCP هيطلع للعملاء بعد المدى والاستثناءات. قبل ما تعمل scope على راوتر أو سيرفر.' , terms: 'dhcp scope pool exclusion lease' },
    binary: { icon: 'binary', ar: 'تحويل IP وبيناري', en: 'IP and binary converter', short: 'العنوان بالبيناري والهيكس، وبتات الشبكة والأجهزة. للمذاكرة وفهم subnetting.' , terms: 'binary hex ip to binary bits octet' },
    base: { icon: 'base', ar: 'تحويل أساس', en: 'Base converter', short: 'رقم واحد بين بيناري وأوكتال وعشري وهيكس. لما تشوف رقم في لوج أو إعداد غريب.' , terms: 'base converter binary octal decimal hex radix' },
    units: { icon: 'units', ar: 'تحويل وحدات', en: 'Unit converter', short: 'وحدات التخزين والسرعة، عشري وبيناري منفصلين. لما الرقم في الهارد مش زي المكتوب.' , terms: 'units mb gb gib mib storage speed conversion' },
    transfer: { icon: 'swap', ar: 'وقت نقل ملف', en: 'File transfer time', short: 'حجم الملف وسرعة الخط، ويطلعلك مدة النقل. قبل ما تعد بوعد لعميل على نسخة احتياطية.' , terms: 'transfer time download upload bandwidth copy' },
    password: { icon: 'key', ar: 'مولّد باسورد', en: 'Password generator', short: 'باسورد قوي بطول وخيارات، وبيتحسب على جهازك. لما تحتاج باسورد لجهاز أو حساب.' , terms: 'password generator random strong passphrase' },
    ports: { icon: 'ports', ar: 'بحث البورتات', en: 'Port lookup', short: 'تدوّر على بورت برقمه أو باسم الخدمة. لما تشوف بورت في فايروول ومش عارف بتاع إيه.' , terms: 'port lookup tcp udp service number 443 80' },
    json: { icon: 'braces', ar: 'تنسيق JSON', en: 'JSON formatter', short: 'تنسيق وفحص JSON برسالة خطأ واضحة. لما تاخد رد API أو لوج وعايز تقراه.' , terms: 'json format validate pretty minify api' },
    xml: { icon: 'xml', ar: 'تنسيق XML', en: 'XML formatter', short: 'ترتيب XML وفحص توازن tags. لإعدادات الأجهزة وردود الأنظمة.' , terms: 'xml format validate tags config' },
    hash: { icon: 'hash', ar: 'مولّد هاش', en: 'Hash generator', short: 'هاش SHA-1 و256 و384 و512 لأي نص. للتأكد إن ملف أو نص ما اتغيرش.' , terms: 'hash sha1 sha256 sha384 sha512 checksum md5 file integrity' },
    url: { icon: 'link', ar: 'ترميز URL', en: 'URL encoder', short: 'ترميز وفك ترميز الروابط. لما لينك فيه مسافات أو & وبيتكسر.' , terms: 'url encode decode percent-encoding link' },
    time: { icon: 'clock', ar: 'وقت يونكس', en: 'Unix timestamp', short: 'تحويل timestamp لتاريخ والعكس. لما تلاقي رقم زي 1700000000 في لوج.' , terms: 'unix epoch timestamp time date conversion' },
    interview: { icon: 'quiz', ar: 'وضع المقابلة', en: 'Interview mode', short: 'عشر أسئلة عشوائية من كل الامتحانات، نص دقيقة للسؤال، والنتيجة في الآخر. تحضير سريع قبل انترفيو.' , terms: 'interview mode timed random questions practice' },
    quiz: { icon: 'quiz', ar: 'امتحانات الشبكات', en: 'Networking quiz', short: 'امتحانات قصيرة ووضع مقابلة بمؤقت، وكل إجابة مشروحة. للتحضير للانترفيو والمراجعة.' , terms: 'quiz exam questions interview practice' },
    errors: { icon: 'alert', ar: 'أكواد ويندوز', en: 'Windows error codes', short: 'أكواد ويندوز والمتصفح: معناها وحلها خطوة بخطوة. لما رسالة خطأ تظهر قدامك.' , terms: 'error code windows bsod blue screen 0x' },
    commands: { icon: 'terminal', ar: 'مرجع الأوامر', en: 'Command reference', short: 'أوامر الدعم اليومية بشرح عربي ومولّد أمر جاهز للنسخ. لأوامر ipconfig وping وsystemctl وغيرها.' , terms: 'commands ipconfig ping tracert netsh systemctl cmd' },
    troubleshooting: { icon: 'wrench', ar: 'تشخيص الأعطال', en: 'Troubleshooting steps', short: 'تختار العرض اللي قدامك وتطلعلك خطوات الفحص بالترتيب مع الأوامر. أول ما تدخل على جهاز فيه مشكلة.' , terms: 'troubleshooting steps diagnose fault flow' },
    checklists: { icon: 'checks', ar: 'قوائم شغل', en: 'Checklists', short: 'قوائم جاهزة لتجهيز جهاز أو عطل شبكة أو طابعة، وبتتحفظ على جهازك. عشان ما تنساش خطوة.' , terms: 'checklist setup machine printer network' },
    guides: { icon: 'book', ar: 'أدلة الأعطال', en: 'Guides', short: 'أدلة عربية لأشهر أعطال الدعم: السبب والحل بالتفصيل. للقراءة قبل أو بعد الفحص.' , terms: 'guides faults fixes adsl router dns' },
    ipv6: { icon: 'globe', ar: 'IPv6', en: 'IPv6 reference', short: 'شكل عنوان IPv6 والمدى المهمة والـprefix، وأول خطوات التشخيص على شبكة IPv6.' , terms: 'ipv6 address prefix 64 link-local fe80 slaac ndp' },
    mac: { icon: 'mac', ar: 'بحث MAC', en: 'MAC vendor lookup', short: 'تدوّر على الشركة المصنعة من عنوان MAC. لما تشوف جهاز على الشبكة ومش عارف هو إيه.' , terms: 'mac address vendor oui lookup manufacturer' },
    cabling: { icon: 'cable', ar: 'ترتيب أسلاك الكابل', en: 'Cable pinout', short: 'ترتيب الأسلاك على T568A وT568B وأنهي كابل مستقيم وأنهي معكوس. وقت تجهيز كابل أو تصليح سوكت.' , terms: 'cable pinout rj45 t568a t568b cat5 cat5e cat6 cat6a cat7 crossover straight-through poe' },
    wifi: { icon: 'wifi', ar: 'قنوات الواي فاي', en: 'Wi-Fi channels', short: 'قنوات ٢.٤ و٥ جيجا وتداخلها. لما النت بيقطع أو يبقى بطيء مع إن السرعة كويسة.' , terms: 'wifi channels 2.4ghz 5ghz interference signal' },
    links: { icon: 'globe', ar: 'روابط مهمة', en: 'Useful links', short: 'روابط رسمية لتنزيل الأنظمة والتعريفات والأدوات. كلها من مواقع الشركات نفسها.' , terms: 'links downloads drivers official tools' },
};

// Three groups, because a quiz is not a tool and a code list is not one either.
export const SECTIONS = [
    {
        key: 'tools',
        ar: 'أدوات',
        en: 'Tools',
        line: 'اللي بتحسب أو تدوّر: subnet وVLSM وDHCP وبورتات وتحويلات ووحدات.',
        icon: 'sec-tools',
        unit: { one: 'أداة واحدة', two: 'أداتين', few: 'أدوات', many: 'أداة' },
        tools: ['subnet', 'vlsm', 'dhcp', 'binary', 'base', 'units', 'transfer', 'password', 'ports', 'json', 'xml', 'hash', 'url', 'time'],
    },
    {
        key: 'training',
        ar: 'تدريب',
        en: 'Training',
        line: 'امتحانات وأسئلة مقابلات، بشرح بعد كل إجابة. للتحضير للانترفيو والمراجعة.',
        icon: 'sec-training',
        unit: { one: 'امتحان واحد', two: 'امتحانين', few: 'امتحانات', many: 'امتحان' },
        tools: ['quiz', 'interview'],
    },
    {
        key: 'reference',
        ar: 'مراجع',
        en: 'Reference',
        line: 'أكواد ويندوز وأوامر وأدلة أعطال وروابط رسمية وقوائم شغل. ترجع لها وقت الشغل.',
        icon: 'sec-reference',
        unit: { one: 'مرجع واحد', two: 'مرجعين', few: 'مراجع', many: 'مرجع' },
        tools: ['errors', 'commands', 'troubleshooting', 'checklists', 'guides', 'ipv6', 'mac', 'cabling', 'wifi', 'links'],
    },
];

// Which section a page belongs to, so every page can show where it sits.
export const SECTION_OF = SECTIONS.reduce((map, section) => {
    section.tools.forEach((key) => { map[key] = section.key; });
    return map;
}, {});

export const TOP = ['subnet', 'ports', 'errors', 'quiz', 'dhcp', 'commands'];
