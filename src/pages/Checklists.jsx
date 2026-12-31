import { useEffect, useState } from 'react';
import { CHECKLISTS } from '../data/data-checklists.js';
import Bidi from '../bidi.jsx';
import { CopyButton, Group, Note, PageHead, Progress, RowActions } from '../ui.jsx';

const STORE_KEY = 'network-toolkit-checklists-v1';

// The ticks live in the browser, so leaving the page and coming back keeps them.
function readDone() {
    const empty = Object.fromEntries(CHECKLISTS.map((list) => [list.name, []]));
    try {
        const raw = window.localStorage.getItem(STORE_KEY);
        if (!raw) return empty;
        const saved = JSON.parse(raw);
        const merged = { ...empty };
        for (const key of Object.keys(empty)) {
            if (Array.isArray(saved[key])) merged[key] = saved[key].filter((n) => Number.isInteger(n));
        }
        return merged;
    } catch (error) {
        return empty;
    }
}

export default function Checklists() {
    useEffect(() => {
        document.title = 'قوائم شغل — Network toolkit';
    }, []);

    const [done, setDone] = useState(readDone);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORE_KEY, JSON.stringify(done));
        } catch (error) {
            /* private mode: the ticks work, they just are not remembered */
        }
    }, [done]);

    function toggle(listName, index) {
        setDone((current) => {
            const set = new Set(current[listName]);
            if (set.has(index)) set.delete(index);
            else set.add(index);
            return { ...current, [listName]: [...set] };
        });
    }

    function reset(listName) {
        setDone((current) => ({ ...current, [listName]: [] }));
    }

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="قوائم شغل"
               
                fact="قوائم جاهزة لشغل بتعمله كتير: جهاز جديد، عطل شبكة، مستخدم جديد. علّم على اللي خلصته"
            />
            {CHECKLISTS.map((list) => {
                const picked = done[list.name] || [];
                return (
                    <Group key={list.name} rtl label="قائمة" heading={list.name}>
                        <Progress done={picked.length} total={list.items.length} />
                        <div className="nt-check-list">
                            {list.items.map((item, index) => (
                                <label key={index} dir="rtl" className={'nt-check' + (picked.includes(index) ? ' is-done' : '')}>
                                    <input type="checkbox" checked={picked.includes(index)} onChange={() => toggle(list.name, index)} />
                                    <span className="nt-check-text" dir="rtl" lang="ar">
                                        <span className="lat">{item.term}</span>
                                        <span className="nt-check-colon">{':'}</span>
                                        <span className="nt-check-ar"><Bidi text={item.ar} /></span>
                                    </span>
                                </label>
                            ))}
                        </div>
                        <RowActions>
                            <CopyButton text={list.items.map((item, index) => index + 1 + '. ' + item.term + ': ' + item.ar).join('\n')} label={list.name} />
                            <button type="button" className="nt-btn" onClick={() => reset(list.name)}>ابدأ من الأول</button>
                        </RowActions>
                    </Group>
                );
            })}
        </div>
    );
}
