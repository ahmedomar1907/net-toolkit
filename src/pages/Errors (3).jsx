import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { WINDOWS_ERRORS } from '../data/data-errors.js';
import Bidi from '../bidi.jsx';
import { ar, arCount, ClearInputs, Empty, Field, Group, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

function ErrorCard({ item }) {
    return (
        <div className="nt-card nt-error-card">
            <div className="nt-card-top"><p className="nt-card-label" dir="ltr">{item.code}</p></div>
            <p className="nt-card-value" dir="rtl" lang="ar"><Bidi text={item.title} /></p>
            <p className="nt-card-use" dir="rtl" lang="ar"><Bidi text={item.meaning} /></p>
            <ol className="nt-steps">
                {item.fixes.map((fix, index) => (
                    <li key={index} className="nt-step">
                        <span className="nt-step-n" aria-hidden="true">{ar(index + 1)}</span>
                        <div className="nt-step-body"><p className="nt-step-title" dir="rtl" lang="ar"><Bidi text={fix} /></p></div>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default function Errors() {
    useEffect(() => {
        document.title = 'أكواد ويندوز — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('errors', { query: '' });
    const query = form.query;
    const setQuery = set.query;
    // A search result or a link like /errors?q=0x80070005 opens on that code.
    const [params] = useSearchParams();
    useEffect(() => {
        // A link with ?q= opens on that code. Anything else opens on the whole
        // list, even if an older search is still stored from a past visit.
        setQuery(params.get('q') || '');
    }, [params]);
    const term = query.trim().toLowerCase();
    const found = term
        ? WINDOWS_ERRORS.filter((item) =>
            item.code.toLowerCase().includes(term) ||
            item.title.toLowerCase().includes(term) ||
            item.meaning.toLowerCase().includes(term) ||
            item.fixes.join(' ').toLowerCase().includes(term))
        : WINDOWS_ERRORS;

    const isBrowser = (code) => /^(DNS_|ERR_)/.test(code);
    const browser = found.filter((item) => isBrowser(item.code));
    const windows = found.filter((item) => !isBrowser(item.code));
    const count = (n) => arCount(n, { one: 'كود واحد', two: 'كودين', few: 'أكواد', many: 'كود' });

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="أكواد ويندوز"
               
                fact="الرسالة اللي بتظهرلك في ويندوز أو المتصفح فيها كود زي 0x80070005. اكتبه هنا وتطلعلك المشكلة وحلها في خطوات."
            >
                <div className="nt-page-example" dir="rtl">
                    <button type="button" className="nt-btn" onClick={() => setQuery('0x80070005')}>جرب مثال</button>
                </div>
            </PageHead>

            <Group rtl label="البحث" heading="دوّر على كود">
                <Field label="الكود أو كلمة" value={query} placeholder="0x80070035" hint="اكتب الكود زي ما هو، أو كلمة عربية من المعنى زي صلاحية أو تحديث أو طابعة أو اتصال." onChange={setQuery} />
                <ClearInputs onClear={resetForm} />
            </Group>

            {windows.length ? (
                <Group rtl label="ويندوز" heading={count(windows.length)}>
                    <div className={'nt-cards' + (windows.length <= 2 ? ' is-few' : '')}>{windows.map((item) => <ErrorCard key={item.code} item={item} />)}</div>
                </Group>
            ) : null}

            {browser.length ? (
                <Group rtl label="المتصفح" heading={count(browser.length)}>
                    <div className={'nt-cards' + (browser.length <= 2 ? ' is-few' : '')}>{browser.map((item) => <ErrorCard key={item.code} item={item} />)}</div>
                </Group>
            ) : null}

            {!found.length ? (
                <Group rtl label="النتائج" heading="مفيش كود">
                    <Empty>مفيش كود بالشكل ده في القائمة. جرّب جزء من الرسالة بالإنجليزي، زي access أو timeout.</Empty>
                    <div className="nt-chips">
                        {['0x80070005', '0x80070035', '0x80070490', 'ERR_NAME_NOT_RESOLVED', 'DNS_PROBE_FINISHED_NXDOMAIN'].map((code) => (
                            <button key={code} type="button" className="nt-chip" onClick={() => setQuery(code)}>{code}</button>
                        ))}
                    </div>
                </Group>
            ) : null}
        </div>
    );
}
