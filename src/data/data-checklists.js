// Checklists: plain data, so a new list is a new entry here and nothing else.
// The list name and the technical term stay English; the explanation is Arabic.

export const CHECKLISTS = [
    {
        id: 'new-pc',
        name: 'New machine setup',
        items: [
            { term: 'Windows updates', ar: 'حدث ويندوز لآخر نسخة قبل أي حاجة.' },
            { term: 'Drivers', ar: 'ركب تعريفات الشاشة والشبكة والصوت من موقع الشركة.' },
            { term: 'Domain join', ar: 'ضم الجهاز للدومين واتأكد إن DNS بيشاور على الكنترولر.' },
            { term: 'Azure AD', ar: 'سجل الجهاز لو الشغل على Microsoft 365.' },
            { term: 'Antivirus', ar: 'ركب الحماية واتأكد إنها محدثة.' },
            { term: 'Printers', ar: 'عرف الطابعات وثبت عناوينها.' },
            { term: 'User profile', ar: 'اعمل حساب المستخدم وانقل ملفاته.' },
        ],
    },
    {
        id: 'network-fault',
        name: 'Network fault',
        items: [
            { term: 'Cable and Wi-Fi', ar: 'شيك على الوصلة الفيزيائية الأول.' },
            { term: 'IP settings', ar: 'اتأكد من العنوان والماسك والجيت واي.' },
            { term: 'Ping gateway', ar: 'اختبر الوصول للراوتر.' },
            { term: 'Ping 8.8.8.8', ar: 'اختبر الخروج للإنترنت.' },
            { term: 'DNS test', ar: 'اختبر حل الأسماء بـnslookup.' },
            { term: 'Second device', ar: 'جرب جهاز تاني عشان تعزل العطل.' },
        ],
    },
    {
        id: 'new-user',
        name: 'New user onboarding',
        items: [
            { term: 'AD account', ar: 'اعمل الحساب في Active Directory.' },
            { term: 'Groups', ar: 'ضيفه للجروبات حسب شغله.' },
            { term: 'Email', ar: 'فعل الإيميل واتأكد إنه بيستقبل.' },
            { term: 'VPN', ar: 'جهز حساب VPN واختبره.' },
            { term: 'Permissions', ar: 'ادّي صلاحيات المجلدات المشتركة بس اللي محتاجها.' },
            { term: 'Password policy', ar: 'خليه يغير الباسورد أول دخول.' },
        ],
    },
    {
        id: 'printer-setup',
        name: 'Printer setup',
        items: [
            { term: 'Static IP', ar: 'ثبت عنوان الطابعة.' },
            { term: 'Driver', ar: 'ركب التعريف الرسمي.' },
            { term: 'Test page', ar: 'اطبع صفحة اختبار.' },
            { term: 'SMB scan', ar: 'ظبط المسح على مجلد مشترك لو مطلوب.' },
            { term: 'Default printer', ar: 'خليها الافتراضية للمستخدم.' },
        ],
    },
    {
        id: 'user-leaving',
        name: 'User leaving',
        items: [
            { term: 'Disable account', ar: 'اقفل الحساب في AD فورًا.' },
            { term: 'Revoke VPN', ar: 'الغي صلاحية VPN.' },
            { term: 'Email forward', ar: 'حول الإيميل للمدير حسب السياسة.' },
            { term: 'Backup files', ar: 'خد نسخة من ملفات الشغل.' },
            { term: 'Return assets', ar: 'استلم اللاب والملحقات ووثقها.' },
        ],
    },
];
