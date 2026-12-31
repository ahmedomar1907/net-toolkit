import { useEffect } from 'react';
import { readFavorites, readRecent, useStoreValue } from '../lib/favorites.js';
import { WINDOWS_ERRORS } from '../data/data-errors.js';
import { QUIZZES } from '../data/data-quiz.js';
import { ar, arCount } from '../ui.jsx';
import { Link } from 'react-router-dom';
import Icon from '../icons.jsx';
import Bidi from '../bidi.jsx';
import { SECTIONS, TOOLS, TOP } from '../sections.js';
import { GUIDES } from '../data/data-guides.js';
import Owner from './Owner.jsx';
import { HeroTopology } from '../art.jsx';

function Heading({ children }) {
    return <h2 className="nt-home-h2" dir="rtl" lang="ar">{children}</h2>;
}

export default function Home() {
    useEffect(() => {
        document.title = 'أدوات شبكات ودعم فني في جيبك — Network toolkit';
    }, []);

    const firstGuides = GUIDES.slice(0, 3);
    const favorites = useStoreValue(readFavorites);
    const recent = useStoreValue(readRecent);
    const toolsSection = SECTIONS.find((item) => item.key === 'tools');
    const refSection = SECTIONS.find((item) => item.key === 'reference');
    const toolCount = toolsSection ? toolsSection.tools.length : 0;
    const refCount = refSection ? refSection.tools.length : 0;
    const questionCount = QUIZZES.reduce((total, quiz) => total + quiz.questions.length, 0);
    // Every number goes somewhere, and every number is the count of the page it
    // opens. A number with no page behind it is noise.
    const stats = [
        { n: toolCount, label: 'أداة', to: '/section/tools' },
        { n: refCount, label: 'مرجع', to: '/section/reference' },
        { n: questionCount, label: 'سؤال', to: '/quiz' },
        { n: WINDOWS_ERRORS.length, label: 'كود', to: '/errors' },
        { n: GUIDES.length, label: 'دليل عطل', to: '/guides' },
    ];
    const favTools = favorites.filter((route) => TOOLS[route.replace(/^\//, '')]);
    const recentTools = recent.map((row) => row.route).filter((route) => TOOLS[route.replace(/^\//, '')]).filter((route) => favTools.indexOf(route) < 0).slice(0, 4);
    // The first screen: the three tools people open most, right under the hero.
    const quickTools = TOP.slice(0, 3);

    return (
        <div className="nt-home">
            <section className="nt-home-hero nt-hero-v2">
                <h1 className="nt-home-title" dir="rtl" lang="ar">أدوات شبكات ودعم فني في جيبك</h1>
                <p className="nt-home-intro" dir="rtl" lang="ar">subnet وبورتات وخطوات تشخيص وأدلة بالعربي، جاهزة على الموبايل.</p>
                <div className="nt-hero-actions">
                    <Link className="nt-btn is-primary" to="/subnet">افتح حاسبة subnet</Link>
                </div>
                <p className="nt-hero-note" dir="rtl" lang="ar">{ar(toolCount + refCount) + ' أداة ومرجع جاهز'}</p>
                <HeroTopology />
            </section>

            <section className="nt-home-block is-quick">
                <Heading>أهم الأدوات</Heading>
                <div className="nt-top-grid">
                    {quickTools.map((route) => {
                        const tool = TOOLS[route];
                        return (
                            <Link key={route} className="nt-top-card" to={'/' + route}>
                                <span className="nt-top-icon" aria-hidden="true"><Icon name={tool.icon} className="" /></span>
                                <span className="nt-top-name" dir="rtl" lang="ar"><Bidi text={tool.ar} /></span>
                                <span className="nt-top-line" dir="rtl" lang="ar"><Bidi text={tool.short} /></span>
                            </Link>
                        );
                    })}
                </div>
                <p className="nt-more-line" dir="rtl" lang="ar">
                    <Link className="nt-foot-link" to="/section/tools">كل الأدوات</Link>
                </p>
            </section>

            <div className="nt-stats">
                {stats.map((stat) => (
                    <Link className="nt-stat" key={stat.label} to={stat.to}>
                        <span className="nt-stat-n">{ar(stat.n)}</span>
                        <span className="nt-stat-row">
                            <span className="nt-stat-label" dir="rtl" lang="ar">{stat.label}</span>
                            <span className="nt-stat-go" aria-hidden="true">‹</span>
                        </span>
                    </Link>
                ))}
            </div>

            {favTools.length || recentTools.length ? (
                <section className="nt-home-block">
                    <Heading>{favTools.length ? 'المفضلة وآخر ما فتحت' : 'آخر ما فتحت'}</Heading>
                    <div className="nt-top-grid">
                        {favTools.concat(recentTools).map((route) => {
                            const tool = TOOLS[route.replace(/^\//, '')];
                            const isFav = favorites.indexOf(route) >= 0;
                            return (
                                <Link key={route} className="nt-top-card" to={route}>
                                    <span className="nt-top-icon" aria-hidden="true">{isFav ? '★' : <Icon name={tool.icon} className="" />}</span>
                                    <span className="nt-top-name" dir="rtl" lang="ar"><Bidi text={tool.ar} /></span>
                                    <span className="nt-top-line" dir="rtl" lang="ar"><Bidi text={tool.short} /></span>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            ) : null}

            <section className="nt-home-block">
                <Heading>الأقسام</Heading>
                <div className="nt-sections">
                    {SECTIONS.map((section) => (
                        <Link key={section.key} className={'nt-section-card nt-sec-' + section.key} to={section.path || '/section/' + section.key}>
                            <span className="nt-sec-icon" aria-hidden="true"><Icon name={section.icon} className="" /></span>
                            <span className="nt-section-card-title" dir="rtl" lang="ar"><Bidi text={section.ar} /></span>
                            <span className="nt-section-card-line" dir="rtl" lang="ar"><Bidi text={section.line} /></span>
                            <span className="nt-section-card-count" dir="rtl" lang="ar">{arCount(section.key === 'training' ? QUIZZES.length : section.tools.length, section.unit)}</span>
                            <span className="nt-section-card-arrow" aria-hidden="true">‹</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="nt-home-block">
                <Heading>امتحانات ومراجع</Heading>
                <div className="nt-pair">
                    <div className="nt-big nt-big-quiz">
                        <h3 className="nt-big-title" dir="rtl" lang="ar">اختبر نفسك قبل المقابلة</h3>
                        <p className="nt-big-line" dir="rtl" lang="ar">امتحانات قصيرة بأسئلة اختيار من متعدد، وكل إجابة مشروحة.</p>
                        <Link className="nt-btn is-primary nt-big-btn" to="/quiz">ابدأ</Link>
                    </div>
                    <div className="nt-big nt-big-guides">
                        <h3 className="nt-big-title" dir="rtl" lang="ar">أدلة الأعطال بالعربي</h3>
                        <div className="nt-big-links">
                            {firstGuides.map((guide) => (
                                <Link key={guide.id} className="nt-big-link" to={'/guide/' + guide.id}>
                                    <span className="nt-big-link-title" dir="rtl" lang="ar"><Bidi text={guide.title} /></span>
                                    <span className="nt-big-link-arrow" aria-hidden="true">‹</span>
                                </Link>
                            ))}
                            <Link className="nt-big-link is-more" to="/guides">
                                <span className="nt-big-link-title" dir="rtl" lang="ar">{'كل الأدلة (' + ar(GUIDES.length) + ')'}</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Owner compact />
        </div>
    );
}
