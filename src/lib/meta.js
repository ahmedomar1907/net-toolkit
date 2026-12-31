import { GUIDES } from '../data/data-guides.js';

// Pages that are not tools still need their own description.
const PAGE_DESCRIPTIONS = {
    '/about': 'Ahmed Omar — IT support and networks. About this site and the person behind it.',
    '/quiz': 'امتحانات شبكات قصيرة ووضع مقابلة بمؤقت، وكل إجابة مشروحة بالعربي. للتحضير للانترفيو والمراجعة.',
    '/guides': 'أدلة عربية لأشهر أعطال الدعم: السبب والحل بالترتيب، من غير ما تدوّر على جوجل.',
    '/errors': 'أكواد أخطاء ويندوز والمتصفح: معنى الكود وحله خطوة بخطوة بالعربي.',
};

export function descriptionFor(pathname) {
    if (PAGE_DESCRIPTIONS[pathname]) return PAGE_DESCRIPTIONS[pathname];
    if (pathname.indexOf('/guide/') === 0) {
        const guide = GUIDES.find((item) => '/guide/' + item.id === pathname);
        if (guide) return guide.summary;
    }
    if (pathname.indexOf('/section/') === 0) return 'قسم من أقسام الموقع: أدوات أو تدريب أو مراجع.';
    return null;
}

// One description per route, so a search result or a shared link reads right.
export function setDescription(text) {
    if (typeof document === 'undefined') return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', text);
}
