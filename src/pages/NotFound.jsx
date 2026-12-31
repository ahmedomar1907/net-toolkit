import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TOOLS, TOP } from '../sections.js';
import Bidi from '../bidi.jsx';
import { Group, PageHead } from '../ui.jsx';
import { NotFoundArt } from '../art.jsx';

export default function NotFound() {
    useEffect(() => {
        document.title = 'الصفحة مش موجودة — Network toolkit';
    }, []);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="الصفحة مش موجودة"
                fact="اللينك ده مش موجود في الموقع. ممكن تكتب اللي بتدور عليه في البحث، أو تبدأ من أشهر الأدوات تحت."
            />
            <NotFoundArt />
            <Group rtl label="الأسرع" heading="دوّر على اللي جاي عشانه">
                <div className="nt-hero-actions">
                    <button
                        type="button"
                        className="nt-btn is-primary"
                        onClick={() => window.dispatchEvent(new Event('nt-search-open'))}
                    >
                        ابحث في الموقع
                    </button>
                    <Link className="nt-btn" to="/">ارجع للرئيسية</Link>
                </div>
            </Group>
            <Group rtl label="روابط" heading="أشهر الأدوات">
                <div className="nt-top-grid">
                    {TOP.map((route) => {
                        const tool = TOOLS[route];
                        return (
                            <Link key={route} className="nt-top-card" to={'/' + route}>
                                <span className="nt-top-name" dir="rtl" lang="ar"><Bidi text={tool.ar} /></span>
                                <span className="nt-top-line" dir="rtl" lang="ar"><Bidi text={tool.short} /></span>
                            </Link>
                        );
                    })}
                </div>
            </Group>
        </div>
    );
}
