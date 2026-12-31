import { useLocation } from 'react-router-dom';
import { TOOLS } from './sections.js';
import Bidi from './bidi.jsx';

const REVIEWED = 'آخر مراجعة: ديسمبر ٢٠٢٦';

const FAQ = [
    {
        q: 'الحساب بيتم فين؟',
        a: 'كله جوه متصفحك. مفيش أي رقم بيتبعت لسيرفر، ومفيش حساب ولا تسجيل دخول.',
    },
    {
        q: 'اللي بكتبه بيتحفظ؟',
        a: 'المدخلات بتتحفظ على جهازك بس، فالأداة بتفتح زي ما سبتها. لو مسحت بيانات المتصفح بتروح معاها.',
    },
    {
        q: 'النتيجة مضمونة؟',
        a: 'الحساب ماشي على قواعد IPv4 القياسية (RFC). راجع القيم في الجدول قبل ما تستخدمها في شبكة حقيقية.',
    },
];

// The block under every tool: when to use it, three plain answers, the privacy
// line and the review date.
export default function ToolTrust() {
    const location = useLocation();
    const tool = TOOLS[location.pathname.replace(/^\//, '')];
    if (!tool) return null;
    return (
        <section className="nt-trust" dir="rtl" lang="ar">
            <p className="nt-trust-when"><Bidi text={'امتى تستخدمها: ' + tool.short} /></p>
            {FAQ.map((item) => (
                <details className="nt-faq" key={item.q}>
                    <summary><Bidi text={item.q} /></summary>
                    <p><Bidi text={item.a} /></p>
                </details>
            ))}
            <p className="nt-trust-date">{REVIEWED}</p>
        </section>
    );
}
