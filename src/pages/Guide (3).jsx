import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Bidi from '../bidi.jsx';
import { GUIDES } from '../data/data-guides.js';
import { PageHead } from '../ui.jsx';

function readingTime(guide) {
    const words = [guide.summary, guide.problem, guide.cause].concat(guide.steps || []).join(' ').split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(2, Math.round(words / 180));
    // Arabic counts: two takes the dual, three to ten the plural, eleven and up the singular.
    const label = minutes === 2 ? 'دقيقتين' : minutes <= 10 ? minutes + ' دقايق' : minutes + ' دقيقة';
    return 'قراءة في ' + label;
}

function describe(text) {
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', text);
}

export default function Guide() {
    const { id } = useParams();
    const guide = GUIDES.find((item) => item.id === id);

    useEffect(() => {
        document.title = guide ? guide.title + ' · ' + guide.en + ' — Network toolkit' : 'الدليل مش موجود — Network toolkit';
        if (guide) describe(guide.summary);
    }, [guide]);

    if (!guide) {
        return (
            <div className="nt-page">
                <PageHead rtl title="الدليل مش موجود" intro="الدليل ده مش موجود لسه." />
                <div className="nt-row-actions"><Link className="nt-btn" to="/guides">كل الأدلة</Link></div>
            </div>
        );
    }

    const related = GUIDES.filter((item) => item.id !== guide.id)
        .sort((a, b) => {
            const sameA = a.tool && guide.tool && a.tool.route === guide.tool.route ? 0 : 1;
            const sameB = b.tool && guide.tool && b.tool.route === guide.tool.route ? 0 : 1;
            return sameA - sameB;
        })
        .slice(0, 3);

    return (
        <div className="nt-page nt-read">
            <header className="nt-guide-head">
                <h1 className="nt-guide-title" dir="rtl" lang="ar"><Bidi text={guide.title} /></h1>
                <p className="nt-guide-meta">
                    <span dir="rtl" lang="ar">{readingTime(guide)}</span>
                </p>
            </header>

            <section className="nt-answer">
                <p className="nt-answer-label">
                    <span dir="rtl" lang="ar">الإجابة السريعة</span>
                </p>
                <p className="nt-answer-text" dir="rtl" lang="ar"><Bidi text={guide.answer || guide.summary} /></p>
            </section>

            {guide.steps && guide.steps.length ? (
                <section className="nt-guide-block">
                    <h2 className="nt-guide-h2">
                        <span dir="rtl" lang="ar">الخطوات</span>
                    </h2>
                    <ol className="nt-step-cards">
                        {guide.steps.map((step, index) => (
                            <li key={index} className="nt-step-card">
                                <span className="nt-step-badge" aria-hidden="true">{index + 1}</span>
                                <p className="nt-step-card-text" dir="rtl" lang="ar"><Bidi text={step} /></p>
                            </li>
                        ))}
                    </ol>
                </section>
            ) : null}

            {guide.cause ? (
                <section className="nt-why">
                    <h2 className="nt-guide-h2">
                        <span dir="rtl" lang="ar">ليه بيحصل</span>
                    </h2>
                    <p className="nt-why-text" dir="rtl" lang="ar"><Bidi text={guide.cause} /></p>
                </section>
            ) : null}

            {guide.tool && guide.tool.route ? (
                <section className="nt-tool-cta">
                    <p className="nt-cta-label">
                        <span dir="rtl" lang="ar">الأداة اللي بتعمل الشغل</span>
                    </p>
                    <p className="nt-cta-title" dir="rtl" lang="ar">{guide.tool.title || 'افتح الأداة وطبّق الخطوات'}</p>
                    <Link className="nt-btn is-primary" to={'/' + guide.tool.route}>
                        <span dir="rtl" lang="ar">{guide.tool.label || 'افتح الأداة'}</span>
                    </Link>
                </section>
            ) : null}

            {related.length ? (
                <section className="nt-guide-block">
                    <h2 className="nt-guide-h2">
                        <span dir="rtl" lang="ar">أدلة تانية</span>
                    </h2>
                    <div className="nt-related">
                        {related.map((item) => (
                            <Link key={item.id} className="nt-related-item" to={'/guide/' + item.id}>
                                <span className="nt-related-title" dir="rtl" lang="ar"><Bidi text={item.title} /></span>
                            </Link>
                        ))}
                    </div>
                </section>
            ) : null}

            <div className="nt-row-actions">
                <Link className="nt-btn" to="/guides"><span dir="rtl" lang="ar">كل الأدلة</span></Link>
            </div>
        </div>
    );
}
