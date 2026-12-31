import { useEffect, useMemo, useState } from 'react';
import { decimalValue, fullBinary, fullHex, ipFromBits, octetRows, parseBits, parseIp, prefixOk } from '../lib/binary.js';
import Bidi from '../bidi.jsx';
import { Card, ClearInputs, CopyButton, ErrorBox, Field, Group, IdleHint, PageHead, Pairs, ResultTable, Segmented } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const BINARY_DEFAULTS = {
    mode: 'ip',
    ipText: '',
    bitsText: '',
    prefixText: '',
};

export default function Binary() {
    useEffect(() => {
        document.title = 'تحويل IP وبيناري — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('binary', BINARY_DEFAULTS);
    const mode = form.mode;
    const ipText = form.ipText;
    const bitsText = form.bitsText;
    const prefixText = form.prefixText;
    const idle = mode === 'ip' ? !ipText.trim() : !bitsText.trim();
    const setMode = set.mode;
    const setIpText = set.ipText;
    const setBitsText = set.bitsText;
    const setPrefixText = set.prefixText;

    const ip = useMemo(() => parseIp(ipText), [ipText]);
    const bits = useMemo(() => parseBits(bitsText), [bitsText]);
    const prefix = useMemo(() => prefixOk(prefixText), [prefixText]);
    const active = mode === 'ip' ? ip : bits;

    function flip() {
        if (mode === 'ip') {
            if (ip.ok) setBitsText(fullBinary(ip.octets));
            setMode('bits');
        } else {
            if (bits.ok) setIpText(ipFromBits(bits.bits));
            setMode('ip');
        }
    }

    const ready = active.ok && prefix.ok;
    const octets = ready ? active.octets : [];
    const networkBits = ready ? prefix.prefix : 0;

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="تحويل IP وبيناري"
               
                fact="تشوف الـIP بالبيناري والهيكس، مفيد لما تحسب الماسك بإيدك أو تفهم subnetting"
            />
            <p className="nt-use-line" dir="rtl" lang="ar"><Bidi text="استخدمها للمذاكرة وفهم الـsubnetting. للحساب الفعلي لشبكة شغّالة، حاسبة subnet بتطلعلك كل النتيجة مرة واحدة." /></p>

            <Group rtl label="الخطوة ١" heading="عندك إيه؟">
                <Segmented
                    label="نوع الإدخال"
                    value={mode}
                    options={[{ value: 'ip', label: 'عنوان IP' }, { value: 'bits', label: '32 بت' }]}
                    onChange={setMode}
                />
                {mode === 'ip' ? (
                    <Field label="عنوان IP" value={ipText} placeholder="192.168.1.10" hint="أربع أرقام بينهم نقط، كل رقم من 0 إلى 255." onChange={setIpText} />
                ) : (
                    <Field label="32 بت" value={bitsText} placeholder="11000000.10101000.00000001.00001010" hint="32 بت، تقدر تفصلهم بنقط أو مسافات أو تسيبهم ورا بعض." onChange={setBitsText} />
                )}
                <Field label="prefix" value={prefixText} placeholder="24" inputMode="numeric" hint="prefix بيحدد أنهي بتات للشبكة وأنهي للأجهزة." onChange={setPrefixText} />
                <button type="button" className="nt-add" onClick={flip}>
                    {mode === 'ip' ? 'حوّل لإدخال بيناري' : 'حوّل لإدخال عنوان'}
                </button>
                <ClearInputs onClear={resetForm} />
            </Group>

            {idle ? (
                <IdleHint>{mode === 'ip' ? 'اكتب عنوان IP والماسك، وتشوفه بالبيناري والهيكس على طول.' : 'اكتب ٣٢ بت والماسك، وتشوف العنوان بالشكل العادي على طول.'}</IdleHint>
            ) : !active.ok ? (
                <ErrorBox error={active.error} hint={mode === 'ip' ? 'العنوان لازم أربع أرقام من 0 إلى 255 بينهم نقط.' : 'لازم 32 بت بالظبط، أصفار وآحاد بس.'} />
            ) : !prefix.ok ? (
                <ErrorBox error={prefix.error} hint="prefix من 0 إلى 32." />
            ) : null}

            {ready ? (
                <>
                    <Group rtl label="الخطوة ٢" heading="32 بت">
                        <div className="nt-bits">
                            {octets.map((value, octetIndex) => (
                                <div key={octetIndex} className="nt-bit-row">
                                    {value.toString(2).padStart(8, '0').split('').map((bit, bitIndex) => {
                                        const position = octetIndex * 8 + bitIndex;
                                        return <span key={bitIndex} className={position < networkBits ? 'nt-bit is-net' : 'nt-bit'}>{bit}</span>;
                                    })}
                                </div>
                            ))}
                        </div>
                        <p className="nt-legend">
                            <span className="nt-legend-dot" />{'بتات الشبكة (' + prefix.prefix + ')'}
                            <span className="nt-legend-dot is-host" />{'بتات الأجهزة (' + (32 - prefix.prefix) + ')'}
                        </p>
                        <p className="nt-card-ar" dir="rtl" lang="ar">الأخضر بتات الشبكة، والرمادي بتات الأجهزة.</p>
                    </Group>

                    <Group rtl label="الخطوة ٣" heading="أوكتيت أوكتيت">
                        <div className="nt-cards">
                            {octetRows(octets).map((row) => (
                                <div key={row.position} className="nt-card">
                                    <div className="nt-card-top">
                                        <p className="nt-card-label" dir="rtl" lang="ar">{'أوكتيت ' + row.position}</p>
                                        <CopyButton text={row.binary} label="أوكتيت" />
                                    </div>
                                    <p className="nt-card-value" dir="ltr">{row.binary}</p>
                                    <Pairs rows={[['عشري', row.decimal], ['هيكس', row.hex]]} />
                                    <p className="nt-card-ar" dir="rtl" lang="ar">
                                        <Bidi text={'البايت رقم ' + row.position + ' في العنوان: ' + row.decimal + ' عشري، و' + row.hex + ' هيكس.'} />
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Group>

                    <Group rtl label="الخطوة ٤" heading="العنوان كله">
                        <ResultTable rows={[
                            { label: 'عنوان IP', value: octets.join('.') },
                            { label: 'بيناري', value: fullBinary(octets) },
                            { label: 'هيكس', value: fullHex(octets) },
                            { label: 'عشري', value: String(decimalValue(octets)) },
                        ]} />
                    </Group>
                </>
            ) : null}
        </div>
    );
}
