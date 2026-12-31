import { useEffect, useMemo, useRef, useState } from 'react';
import { calcSubnet, parseMask, summaryText } from '../lib/subnet.js';
import Bidi from '../bidi.jsx';
import { ar, ClearInputs, CopyButton, ErrorBox, Field, Group, IdleHint, Note, OctetStrip, PageHead, ResultTable, Slider } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const SUBNET_DEFAULTS = { ip: '', maskText: '' };


// Plain-language notes about the network that came out, the way a colleague
// would say them out loud.
function networkChecks(result) {
    const [a, b] = result.network.split('.').map(Number);
    const checks = [];
    const isPrivate = a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
    checks.push(isPrivate
        ? { ok: true, text: 'شبكة داخلية خاصة (RFC1918)، مناسبة جوه الشركة أو البيت.' }
        : { ok: false, text: 'العنوان ده public. متحطوش جوّا شبكة داخلية من غير NAT.' });
    if (a === 127) checks.push({ ok: false, text: 'ده عنوان loopback، مش للاستخدام على الشبكة.' });
    if (a >= 224) checks.push({ ok: false, text: 'ده عنوان multicast أو محجوز، مش بيتحط على أجهزة.' });
    if (result.prefix === 31) {
        checks.push({ ok: true, text: 'شبكة /31 بين راوترين على طول (RFC 3021): العنوانين الاتنين بيتحطوا على أجهزة، ومفيش عنوان شبكة ولا broadcast منفصلين.' });
        checks.push({ ok: false, text: 'بعض الأجهزة القديمة بترفض /31 على الواجهة، فلو رفضها استخدم /30.' });
    } else if (result.prefix === 32) {
        checks.push({ ok: true, text: '/32 عنوان واحد لجهاز واحد، زي host route أو loopback.' });
    } else {
        checks.push({ ok: true, text: 'فيه ' + ar(result.usable) + ' عنوان للأجهزة بعد عنوان الشبكة وbroadcast.' });
    }
    if (result.usable > 254) {
        checks.push({ ok: false, text: 'الشبكة أكبر من ٢٥٤ جهاز. قسّمها بأداة تقسيم VLSM بدل شبكة واحدة كبيرة.' });
    }
    return checks;
}

export default function Subnet() {
    useEffect(() => {
        document.title = 'حاسبة subnet — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('subnet', SUBNET_DEFAULTS);
    const ip = form.ip;
    const maskText = form.maskText;
    const setIp = set.ip;
    const setMaskText = set.maskText;
    // The mask in the field is the only truth: the chips, the slider and the
    // +/- buttons all read the prefix from it, so a shared link can never show
    // /16 in the box and light up /24.
    const parsedMask = useMemo(() => parseMask(maskText), [maskText]);
    const prefix = parsedMask.ok ? parsedMask.prefix : 0;

    const calc = useMemo(() => calcSubnet(ip, maskText), [ip, maskText]);
    // The last result that was right stays visible while a field is wrong, so
    // the page never goes blank under someone's hands.
    const lastGood = useRef(null);
    const idle = !ip.trim() && !maskText.trim();
    if (calc.ok) lastGood.current = calc.result;
    const shown = calc.ok ? calc.result : lastGood.current;
    const stale = !calc.ok && Boolean(lastGood.current);

    function applyPrefix(next) {
        const clamped = Math.max(0, Math.min(32, Math.round(next)));
        setMaskText('/' + clamped);
    }

    function onMask(value) {
        setMaskText(value);
    }

    const r = shown;
    const fieldError = (name) => {
        const found = (calc.errors || []).find((row) => row.field === name);
        return found ? found.error : null;
    };

    // A /31 has no network or broadcast address (RFC 3021) and a /32 is one
    // host, so the rows change with the prefix instead of naming addresses the
    // subnet does not have.
    // Nothing typed yet: there is no result to lay out.
    const rows = !r ? [] : r.prefix === 31
        ? [
            { label: 'أول عنوان (بيتحط على جهاز)', value: r.first },
            { label: 'تاني عنوان (بيتحط على جهاز)', value: r.last },
            { label: 'عدد الأجهزة', value: String(r.usable) },
            { label: 'كل العناوين', value: String(r.total) },
            { label: 'الماسك', value: r.mask },
            { label: 'prefix', value: '/' + r.prefix },
            { label: 'الماسك بالمقلوب', value: r.wildcard },
        ]
        : r.prefix === 32
            ? [
                { label: 'العنوان الوحيد', value: r.ip },
                { label: 'عدد الأجهزة', value: String(r.usable) },
                { label: 'الماسك', value: r.mask },
                { label: 'prefix', value: '/' + r.prefix },
                { label: 'الماسك بالمقلوب', value: r.wildcard },
            ]
            : [
                { label: 'عنوان الشبكة', value: r.network },
                { label: 'عنوان broadcast', value: r.broadcast },
                { label: 'أول عنوان متاح', value: r.first },
                { label: 'آخر عنوان متاح', value: r.last },
                { label: 'عدد الأجهزة', value: String(r.usable) },
                { label: 'كل العناوين', value: String(r.total) },
                { label: 'الماسك', value: r.mask },
                { label: 'prefix', value: '/' + r.prefix },
                { label: 'الماسك بالمقلوب', value: r.wildcard },
            ];

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="حاسبة subnet"
               
                fact="اكتب IP والماسك وتعرف الشبكة بتاعتها وكام جهاز تشيل، لما تركّب شبكة أو توزّع عناوين على أجهزة"
            />
            <p className="nt-use-line" dir="rtl" lang="ar"><Bidi text="استخدمها لما يكون عندك عنوان واحد وعايز تعرف شبكته ومداه. لو هتقسّم شبكة كبيرة لأقسام بأحجام مختلفة، ده تقسيم VLSM." /></p>

            <div className="nt-calc2">
            <Group rtl label="الخطوة ١" heading="اكتب العنوان">
                <div className="nt-form-col" dir="rtl">
                <div className="nt-fields">
                        <Field
                            label="عنوان IP"
                            value={ip}
                            placeholder="192.168.1.10"
                            onChange={setIp}
                            invalid={!idle && Boolean(fieldError('address'))}
                            error={idle ? null : fieldError('address')}
                            errorId="subnet-ip-error"
                        />
                        <Field
                            label="prefix أو الماسك"
                            value={maskText}
                            placeholder="/24"
                            hint="اكتب /24 أو 255.255.255.0، والحساب بيمشي على اللي مكتوب."
                            onChange={onMask}
                            onCommit={onMask}
                            invalid={!idle && Boolean(fieldError('mask'))}
                            error={idle ? null : fieldError('mask')}
                            errorId="subnet-mask-error"
                        />
                    </div>
                    <div className="nt-chips nt-prefix-chips">
                        {[24, 25, 26, 27, 28, 30].map((value) => (
                            <button
                                key={value}
                                type="button"
                                className={'nt-chip' + (prefix === value ? ' is-on' : '')}
                                aria-pressed={prefix === value ? 'true' : 'false'}
                                onClick={() => applyPrefix(value)}
                            >
                                <span className="lat" dir="ltr">{'/' + value}</span>
                            </button>
                        ))}
                    </div>
                    <div className="nt-prefix-row">
                        <Slider label="prefix" min={0} max={32} value={prefix} onInput={applyPrefix} />
                        <div className="nt-prefix-btns">
                            <button type="button" className="nt-prefix-btn" aria-label="قلل prefix" onClick={() => applyPrefix(prefix - 1)}>−</button>
                            <span className="nt-prefix-value" dir="ltr">{'/' + prefix}</span>
                            <button type="button" className="nt-prefix-btn" aria-label="زوّد prefix" onClick={() => applyPrefix(prefix + 1)}>+</button>
                        </div>
                    </div>
                    <p className="nt-example-line" dir="rtl" lang="ar">
                        جرّب مثال:
                        {' '}
                        <button type="button" className="nt-link-btn" onClick={() => { set.ip('192.168.1.0'); set.maskText('/24'); }}>192.168.1.0/24</button>
                    </p>
                </div>
<ClearInputs onClear={resetForm} />
            </Group>



            <Group rtl label="الخطوة ٢" heading="النتيجة">
                {idle ? (
                    <IdleHint>اكتب عنوان IP والـprefix، والنتيجة بتظهر على طول تحت.</IdleHint>
                ) : !calc.ok ? (
                    <ErrorBox
                        error={(calc.errors || []).length > 1
                            ? (calc.errors || []).map((row) => row.error).join(' — ')
                            : (calc.error || '')}
                        hint="راجع الحقلين: عنوان IP بأربع أرقام، وprefix من 0 إلى 32 أو ماسك زي 255.255.255.0."
                    />
                ) : null}
                {stale ? (
                    <p className="nt-stale-note" dir="rtl" lang="ar">النتيجة دي للقيمة السابقة</p>
                ) : null}
                {r ? (
                    <div className={stale ? 'is-stale' : undefined}>
                        <div className="nt-results-head">
                            <CopyButton text={summaryText(r)} label="كل النتائج" />
                        </div>
                        <OctetStrip octets={r.network.split('.').map(Number)} prefix={r.prefix} />
                        <div className="nt-hero">
                            <p className="nt-hero-label" dir="rtl" lang="ar">الشبكة</p>
                            <p className="nt-hero-value" dir="ltr">{r.network + '/' + r.prefix}</p>
                            <p className="nt-hero-ar" dir="rtl" lang="ar">الشبكة كلها في سطر واحد، جاهزة للنسخ في تقرير أو تذكرة.</p>
                            <CopyButton text={summaryText(r)} label="كل النتيجة" />
                        </div>
                        <ResultTable rows={rows} />
                        <div className="nt-checks">
                            <p className="nt-checks-title" dir="rtl" lang="ar">افحص الشبكة دي</p>
                            <ul>
                                {networkChecks(r).map((check, position) => (
                                    <li key={position} className={check.ok ? 'is-ok' : 'is-warn'}>
                                        <span className="nt-check-mark" aria-hidden="true">{check.ok ? '✓' : '⚠'}</span>
                                        <span dir="rtl" lang="ar"><Bidi text={check.text} /></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {(r.notes || []).map((note) => <Note key={note}>{note}</Note>)}
                    </div>
                ) : null}
            </Group>
            </div>
        </div>
    );
}
