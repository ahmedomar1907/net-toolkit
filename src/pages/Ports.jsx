import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PORTS, TOP20 } from '../data/data.js';
import Bidi from '../bidi.jsx';
import { ar, Card, ClearInputs, Empty, ErrorBox, Field, Group, PageHead, arCount } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

export default function Ports() {
    useEffect(() => {
        document.title = 'دوّر على بورت — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('ports', { query: '' });
    const query = form.query;
    const setQuery = set.query;
    const [params] = useSearchParams();
    useEffect(() => {
        const fromLink = params.get('q');
        if (fromLink) setQuery(fromLink);
    }, [params]);
    const term = query.trim().toLowerCase();
    // A port number is 16 bits: 0 to 65535. A bigger number is not "not found",
    // it is outside what a port can be.
    const numeric = /^\d+$/.test(term);
    const overLimit = numeric && Number(term) > 65535;
    const exact = term ? PORTS.filter((item) => String(item.port) === term) : [];
    const rest = term
        ? PORTS.filter((item) => String(item.port) !== term && (String(item.port).includes(term) || item.service.toLowerCase().includes(term) || item.keys.includes(term)))
        : [];
    const found = overLimit ? [] : exact.concat(rest);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="بحث البورتات"
               
                fact={ar(PORTS.length) + ' بورت، ابحث برقم أو اسم الخدمة لما تشوف بورت ومش عارف بتاع إيه'}
            />

            <Group rtl label="البحث" heading="دوّر على بورت">
                <Field label="رقم البورت أو اسم الخدمة" value={query} placeholder="443, dns, smb" hint="اكتب رقم البورت أو اسم الخدمة، زي 443 أو dns." onChange={setQuery} />
                <ClearInputs onClear={resetForm} />
            </Group>

            {overLimit ? (
                <ErrorBox
                    error={'البورت أقصاه 65535، و' + term + ' أكبر من كده.'}
                    hint="رقم البورت 16 بت، من 0 لـ65535. لو الرقم اللي في اللوج أطول من كده يبقى مش بورت."
                />
            ) : null}

            {term && !overLimit ? (
                <Group rtl label="النتائج" heading={found.length ? arCount(found.length, { one: 'نتيجة واحدة', two: 'نتيجتين', few: 'نتايج', many: 'نتيجة' }) : 'مفيش نتيجة'}>
                    {found.length === 0 ? (
                        <>
                            <Empty>مفيش بورت بالاسم أو الرقم ده في القائمة. جرّب اسم الخدمة بالإنجليزي، زي smtp أو rdp.</Empty>
                            <div className="nt-chips">
                                {TOP20.slice(0, 5).map((portNumber) => {
                                    const item = PORTS.find((entry) => entry.port === portNumber);
                                    if (!item) return null;
                                    return (
                                        <button key={portNumber} type="button" className="nt-chip" onClick={() => setQuery(String(item.port))}>
                                            {String(item.port) + ' · ' + item.service}
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        <div className="nt-cards">
                            {found.map((item) => (
                                <Card key={item.port + item.proto} label={item.port + ' · ' + item.proto} value={item.service} ar={item.ar} />
                            ))}
                        </div>
                    )}
                </Group>
            ) : null}

            <Group rtl label="مرجع" heading={'أشهر ' + ar(TOP20.length) + ' بورت'}>
                <ul className="nt-ports">
                    {TOP20.map((portNumber) => {
                        const item = PORTS.find((entry) => entry.port === portNumber);
                        if (!item) return null;
                        return (
                            <li key={portNumber} className="nt-port">
                                <span className="nt-port-num" dir="ltr">{String(item.port)}</span>
                                <span className="nt-port-body">
                                    <span className="nt-port-service">{item.service + ' '}<span className="nt-port-proto">{item.proto}</span></span>
                                    <span className="nt-port-use" dir="rtl" lang="ar"><Bidi text={item.ar} /></span>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </Group>
        </div>
    );
}
