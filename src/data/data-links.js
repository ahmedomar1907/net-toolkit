// Useful links: official pages only, each one opened and checked before it went in.
// Shape: { id, name, items: [{ name, url, desc, warn? }] }. The order here is the
// order on the page.

export const LINK_GROUPS = [
    {
        id: 'windows',
        name: 'ويندوز',
        items: [
            {
                name: 'تنزيل ويندوز ١١ (Windows 11)',
                url: 'https://www.microsoft.com/en-us/software-download/windows11',
                desc: 'الصفحة الرسمية من مايكروسوفت لتنزيل ويندوز ١١ أو عمل فلاشة أو ملف ISO، وهي أول حاجة تفتحها قبل تنصيب أو إعادة تنصيب أي جهاز.',
            },
            {
                name: 'تنزيل ويندوز ١٠ (Windows 10)',
                url: 'https://www.microsoft.com/en-us/software-download/windows10',
                desc: 'نسخة 22H2 الرسمية لعمل فلاشة أو ترقية جهاز قديم لسه شغال بويندوز ١٠.',
                warn: 'ويندوز ١٠ خرج من الدعم في أكتوبر ٢٠٢٥، ومبقاش بياخد تحديثات أمان، فخليه للاحتياط بس.',
            },
            {
                name: 'أداة إنشاء ميديا ويندوز (Media Creation Tool)',
                url: 'https://www.microsoft.com/en-us/software-download/windows11',
                desc: 'الأداة اللي بتعمل فلاشة USB أو ملف ISO لويندوز ١١، بتستخدمها لما تحتاج تنصّب النظام على جهاز تاني أو تصلّح جهاز مش بيفتح.',
            },
        ],
    },
    {
        id: 'printers',
        name: 'تعريفات الطابعات',
        items: [
            {
                name: 'تعريفات طابعات HP',
                url: 'https://support.hp.com/emea_africa-en/drivers',
                desc: 'تكتب موديل الطابعة وتنزّل التعريف الكامل وبرنامج HP، وهي الطريقة الرسمية لما الجهاز مبيشوفش الطابعة أو الطباعة بتبوظ.',
            },
            {
                name: 'تعريفات طابعات Canon',
                url: 'https://www.canon-me.com/support/',
                desc: 'بحث باسم الموديل وتنزيل الـ drivers والـ software وملفات الفيرموير الرسمية من كانون.',
            },
            {
                name: 'تعريفات طابعات Epson',
                url: 'https://epson.com/Support/sl/s',
                desc: 'صفحة دعم إبسون الرسمية: تختار الطابعة بالموديل وتنزّل التعريف وبرنامج الاسكانر بتاعها.',
            },
            {
                name: 'تعريفات طابعات Brother',
                url: 'https://support.brother.com/g/b/',
                desc: 'موقع دعم بروذر الرسمي: بحث بالموديل وتنزيل التعريفات والبرامج والأدلة.',
            },
        ],
    },
    {
        id: 'scanners',
        name: 'تعريفات الاسكانر',
        items: [
            {
                name: 'تعريفات اسكانر HP',
                url: 'https://support.hp.com/emea_africa-en/drivers',
                desc: 'نفس صفحة تعريفات HP بالظبط: مفيش قسم منفصل للاسكانر، بتدوّر على موديل الاسكانر أو الطابعة اللي فيها سكانر وتنزّل التعريف وبرنامج HP Scan.',
            },
            {
                name: 'تعريفات اسكانر Canon',
                url: 'https://www.canon-me.com/support/',
                desc: 'نفس صفحة دعم كانون: اسكانرات imageFORMULA بتظهر في نفس البحث وتنزّل تعريفها من هناك.',
            },
            {
                name: 'تعريفات اسكانر Epson',
                url: 'https://epson.com/Support/sl/s',
                desc: 'نفس صفحة دعم إبسون، وفيها قسم Scanners مخصوص جنب Printers.',
            },
        ],
    },
    {
        id: 'maintenance',
        name: 'أدوات صيانة',
        items: [
            {
                name: 'أداة عمل فلاشة إقلاع (Rufus)',
                url: 'https://rufus.ie/',
                desc: 'بتحوّل ملف ISO لفلاشة USB قابلة للإقلاع، وبتستخدمها في تنصيب ويندوز أو عمل فلاشة إنقاذ أو مسح قرص.',
            },
            {
                name: 'فحص صحة الهارد (CrystalDiskInfo)',
                url: 'https://crystalmark.info/en/software/crystaldiskinfo/',
                desc: 'بتقرا بيانات S.M.A.R.T وحرارة الهارد أو الـ SSD وتقولك حالته، بتستخدمها لما جهاز بيعلّق أو بيهنج أو بتبطّأ من غير سبب.',
            },
        ],
    },
    {
        id: 'basics',
        name: 'برامج أساسية',
        items: [
            {
                name: 'متصفح جوجل كروم (Google Chrome)',
                url: 'https://www.google.com/chrome/',
                desc: 'المتصفح الرسمي من جوجل، بتنزّله على أي جهاز جديد أو بعد تنصيب ويندوز.',
            },
            {
                name: 'قارئ PDF أدوبي (Adobe Acrobat Reader)',
                url: 'https://get.adobe.com/reader/',
                desc: 'القارئ الرسمي لملفات PDF من أدوبي، بتستخدمه لفتح الكتالوجات والأدلة والمستندات اللي العملاء بيبعتها.',
            },
            {
                name: 'برنامج ضغط الملفات (7-Zip)',
                url: 'https://www.7-zip.org/',
                desc: 'بيفك ويضغط كل صيغ الأرشيف (zip و rar و 7z وغيرها)، أساسي على أي جهاز دعم فني.',
            },
        ],
    },
    {
        id: 'network',
        name: 'أدوات شبكات',
        items: [
            {
                name: 'أداة الاتصال بالسيرفرات (PuTTY)',
                url: 'https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html',
                desc: 'برنامج SSH و Telnet للدخول على السيرفرات والسويتشات من ويندوز، بتستخدمه في أي شغل NOC أو ريموت على لينكس.',
            },
            {
                name: 'تحليل حركة الشبكة (Wireshark)',
                url: 'https://www.wireshark.org/download.html',
                desc: 'بيلتقط ويحلل الباكتس على الشبكة عشان تشوف المشكلة فين، بتستخدمه لما يكون في بطء أو انقطاع أو شك في هجوم.',
            },
            {
                name: 'فحص أجهزة الشبكة (Advanced IP Scanner)',
                url: 'https://www.advanced-ip-scanner.com/',
                desc: 'بيعمل مسح للشبكة المحلية ويوريك كل الأجهزة والـ IP والـ MAC والـ shared folders، بتستخدمه أول ما تدخل شبكة جديدة تعرف فيها إيه.',
            },
        ],
    },
];

export const LINK_COUNT = LINK_GROUPS.reduce((total, group) => total + group.items.length, 0);
