import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../icons.jsx';
import Bidi from '../bidi.jsx';
import { SECTIONS, TOOLS } from '../sections.js';
import { GUIDES } from '../data/data-guides.js';
import { ar } from '../ui.jsx';
import { PageHead } from '../ui.jsx';

export default function Section() {
    const { key } = useParams();
    const section = SECTIONS.find((item) => item.key === key);

    useEffect(() => {
        document.title = section ? section.ar + ' — Network toolkit' : 'Section not found — Network toolkit';
    }, [section]);

    if (!section) {
        return (
            <div className="nt-page">
                <PageHead title="Section not found" intro="That section does not exist." />
                <div className="nt-row-actions"><Link className="nt-btn" to="/">رجوع للرئيسية</Link></div>
            </div>
        );
    }

    return (
        <div className="nt-page" data-section={section.key}>
            <PageHead title={section.ar} intro={section.line} rtl />
            <div className={'nt-tools' + (section.tools.length === 1 ? ' is-single' : '')}>
                {section.tools.map((route) => {
                    const tool = TOOLS[route];
                    if (!tool) return null;
                    return (
                        <Link key={route} className="nt-tool" to={'/' + route}>
                            <Icon name={tool.icon} />
                            <span className="nt-tool-body">
                                <span className="nt-tool-name" dir="rtl" lang="ar"><Bidi text={tool.ar} /></span>
                                <span className="nt-tool-en nt-tool-en-tag" dir="ltr">{tool.en}</span>
                                <span className="nt-tool-line" dir="rtl" lang="ar"><Bidi text={tool.short} /></span>
                                {route === 'guides' ? <span className="nt-tool-count" dir="rtl" lang="ar">{ar(GUIDES.length) + ' أدلة جوه'}</span> : null}
                            </span>
                            <span className="nt-tool-arrow" aria-hidden="true">›</span>
                        </Link>
                    );
                })}
            </div>
            <div className="nt-row-actions"><Link className="nt-btn" to="/">رجوع للرئيسية</Link></div>
        </div>
    );
}
