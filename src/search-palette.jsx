import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Bidi from './bidi.jsx';
import { search, suggest } from './search.js';

const LIMIT = 14;

// The result label is the only word the palette writes itself. /about is the
// one English page, so it passes en and the palette speaks English there; every
// other page keeps the Arabic labels.
const KIND_EN = {
    'أداة': 'Tool',
    'تدريب': 'Training',
    'مرجع': 'Reference',
    'دليل': 'Guide',
    'كود': 'Code',
    'بورت': 'Port',
    'لينك': 'Link',
    'قسم': 'Section',
};

// Ctrl+K (or Cmd+K) opens this from any page: type, arrow, Enter.
export default function SearchPalette({ open, onClose, en = false }) {
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const input = useRef(null);
    const navigate = useNavigate();
    const results = useMemo(() => search(query).slice(0, LIMIT), [query]);
    const nearest = useMemo(() => (query.trim() && results.length === 0 ? suggest(query) : []), [query, results.length]);

    useEffect(() => {
        if (!open) return;
        setQuery('');
        setActive(0);
        const timer = setTimeout(() => input.current && input.current.focus(), 30);
        return () => clearTimeout(timer);
    }, [open]);

    useEffect(() => { setActive(0); }, [query]);

    function go(item) {
        if (!item) return;
        onClose();
        if (item.external) window.open(item.route, '_blank', 'noopener');
        else navigate(item.route);
    }

    function onKeyDown(event) {
        if (event.key === 'Escape') {
            onClose();
            return;
        }
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActive((current) => (results.length ? (current + 1) % results.length : 0));
            return;
        }
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActive((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            go(results[active]);
        }
    }

    if (!open) return null;

    return (
        <div className="nt-palette-back" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
            <div className="nt-palette" role="dialog" aria-modal="true" aria-label={en ? 'Search the site' : 'بحث في الموقع'}>
                <button type="button" className="nt-palette-close" aria-label={en ? 'Close search' : 'اقفل البحث'} title={en ? 'Close search' : 'اقفل البحث'} onClick={onClose}>✕</button>
                <input
                    ref={input}
                    className="nt-palette-input"
                    type="search"
                    dir={en ? 'ltr' : 'rtl'}
                    lang={en ? 'en' : 'ar'}
                    placeholder={en ? 'Search a tool, guide, code or port…' : 'دوّر على أداة أو دليل أو كود أو بورت…'}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={onKeyDown}
                />
                <div className="nt-palette-list">
                    {query.trim() === '' ? (
                        <p className="nt-palette-empty" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>{en ? 'Type two letters and you get everything: tools, guides, codes, ports and links.' : 'اكتب حرفين وتلاقي كل حاجة: الأدوات والأدلة والأكواد والبورتات واللينكات.'}</p>
                    ) : results.length === 0 ? (
                        <div className="nt-palette-empty">
                            <p dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>{en ? 'Nothing by that name. Closest match:' : 'مفيش أداة بالاسم ده. أقرب حاجة:'}</p>
                            <div className="nt-palette-suggest">
                                {nearest.map((item) => (
                                    <button key={item.route + item.title} type="button" className="nt-chip" onClick={() => go(item)}>
                                        <Bidi text={item.title} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        results.map((item, index) => (
                            <button
                                key={item.kind + item.route + item.title}
                                type="button"
                                className={'nt-palette-item' + (index === active ? ' is-on' : '')}
                                onMouseEnter={() => setActive(index)}
                                onClick={() => go(item)}
                            >
                                <span className="nt-palette-kind" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>{en ? (KIND_EN[item.kindAr] || item.kindAr) : item.kindAr}</span>
                                <span className="nt-palette-body">
                                    <span className="nt-palette-title" dir="rtl" lang="ar"><Bidi text={item.title} /></span>
                                    {item.sub ? <span className="nt-palette-sub" dir="rtl" lang="ar"><Bidi text={item.sub} /></span> : null}
                                </span>
                            </button>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
