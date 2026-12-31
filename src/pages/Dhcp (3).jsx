import { useEffect, useMemo } from 'react';
import { planScope } from '../lib/dhcp.js';
import Bidi from '../bidi.jsx';
import { ar, Card, ClearInputs, CopyButton, ErrorBox, Field, Group, IdleHint, Note, PageHead, PrintButton } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const DEFAULTS = {
    network: '',
    start: '',
    end: '',
    gateway: '',
    exclusions: '',
};

function summaryText(result) {
    const lines = [
        'DHCP scope: ' + result.start + ' - ' + result.end,
        'network: ' + result.network + ' · mask: ' + result.mask,
        'addresses in range: ' + result.scopeSize,
        'excluded: ' + result.excludedCount,
        'available for clients: ' + result.available,
    ];
    if (result.gateway) lines.push('gateway: ' + result.gateway);
    return lines.join('\n');
}

export default function Dhcp() {
    useEffect(() => {
        document.title = 'حاسبة DHCP scope — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('dhcp', DEFAULTS);
    const plan = useMemo(() => planScope(form), [form.network, form.start, form.end, form.exclusions, form.gateway]);
    const idle = !form.network.trim() && !form.start.trim() && !form.end.trim() && !form.gateway.trim() && !form.exclusions.trim();
    const r = plan.ok ? plan.result : null;
    const fieldError = (name) => {
        const found = (plan.errors || []).find((row) => row.field === name);
        return found ? found.error : null;
    };

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="حاسبة DHCP scope"
               
                fact="بتعمل scope على راوتر أو سيرفر وعايز تعرف كام عنوان هيطلع للعملاء بعد الاستثناءات، ومحدش ياخد عنوان الـgateway"
            />
            <p className="nt-use-line" dir="rtl" lang="ar"><Bidi text="استخدمها قبل ما تظبط scope على راوتر أو سيرفر. هي بتحسب العناوين اللي هتتوزّع، مش تقسيم الشبكة نفسه — للتقسيم استخدم subnet أو VLSM." /></p>

            <Group rtl label="الخطوة ١" heading="الشبكة والمدى">
                <Field
                    label="الشبكة (CIDR)"
                    value={form.network}
                    placeholder="192.168.1.0/24"
                    hint="لازم عنوان الشبكة نفسه ومعاه prefix، زي 192.168.1.0/24"
                    onChange={set.network}
                    invalid={!idle && Boolean(fieldError('network'))}
                    error={idle ? null : fieldError('network')}
                    errorId="dhcp-network-error"
                />
                <Field
                    label="أول عنوان في المدى"
                    value={form.start}
                    placeholder="192.168.1.100"
                    onChange={set.start}
                    invalid={!idle && Boolean(fieldError('start'))}
                    error={idle ? null : fieldError('start')}
                    errorId="dhcp-start-error"
                />
                <Field
                    label="آخر عنوان في المدى"
                    value={form.end}
                    placeholder="192.168.1.200"
                    onChange={set.end}
                    invalid={!idle && Boolean(fieldError('end'))}
                    error={idle ? null : fieldError('end')}
                    errorId="dhcp-end-error"
                />
                <Field
                    label="gateway"
                    value={form.gateway}
                    placeholder="192.168.1.1"
                    hint="اختياري: بنقولك لو الـgateway جوه المدى ولا لأ."
                    onChange={set.gateway}
                    invalid={!idle && Boolean(fieldError('gateway'))}
                    error={idle ? null : fieldError('gateway')}
                    errorId="dhcp-gateway-error"
                />
            </Group>

            <Group rtl label="الخطوة ٢" heading="الاستثناءات">
                <Field
                    label="عناوين مستثناة"
                    value={form.exclusions}
                    placeholder="192.168.1.150-192.168.1.160"
                    hint="عنوان واحد أو مدى بينهم شرطة، وبين كل واحد والتاني فاصلة. سيبها فاضية لو مفيش."
                    onChange={set.exclusions}
                    invalid={!idle && Boolean(fieldError('exclusions'))}
                    error={idle ? null : fieldError('exclusions')}
                    errorId="dhcp-exclusions-error"
                />
            </Group>

            {idle ? (
                <IdleHint>اكتب الشبكة وأول وآخر عنوان في المدى، والاستثناءات لو فيه، وتشوف كام عنوان بيطلع للعملاء.</IdleHint>
            ) : !plan.ok ? (
                <ErrorBox
                    error={(plan.errors || []).length > 1
                        ? (plan.errors || []).map((row) => row.error).join(' — ')
                        : (plan.error || '')}
                    hint="كل الحقول بتتراجع مع بعض، فبتشوف كل الغلط مرة واحدة."
                />
            ) : null}

            {r ? (
                <Group rtl label="الخطوة ٣" heading="النتيجة">
                    <div className="nt-hero">
                        <p className="nt-hero-label" dir="rtl" lang="ar">عناوين متاحة للعملاء</p>
                        <p className="nt-hero-value" dir="ltr">{String(r.available)}</p>
                        <p className="nt-hero-ar" dir="rtl" lang="ar">{'من أصل ' + ar(r.scopeSize) + ' عنوان في المدى، بعد ما شيلنا ' + ar(r.excludedCount) + ' مستثنى.'}</p>
                        <CopyButton text={summaryText(r)} label="ملخص الـscope" />
                    </div>
                    <div className="nt-cards">
                        <Card label="المدى" value={r.start + ' - ' + r.end} ar="أول وآخر عنوان بيتوزعوا على الأجهزة." />
                        <Card label="عدد العناوين في المدى" value={String(r.scopeSize)} ar="كل العناوين من أول المدى لآخره." />
                        <Card label="المستثنى" value={String(r.excludedCount)} ar="عناوين محجوزة مش هتتوزع، زي الطابعات والسيرفرات." />
                        <Card label="المتاح فعليًا" value={String(r.available)} ar="اللي DHCP هيقدر يديه لأجهزة العملاء." />
                        <Card label="الماسك" value={r.mask} ar={'prefix /' + r.prefix + ' للشبكة.'} />
                        <Card label="عنوان broadcast" value={r.broadcast} ar="آخر عنوان في الشبكة، مش بيتوزع." />
                        <Card label="عنوان الشبكة" value={r.network} ar="عنوان الشبكة نفسه، ومش بيتوزع." />
                        <Card label="كل العناوين" value={String(r.usableHosts)} ar="عناوين الأجهزة المتاحة في الشبكة كلها، من غير الشبكة وbroadcast." />
                        <Card label="نسبة المدى من الشبكة" value={r.percent + '%'} ar="قد إيه من عناوين الشبكة داخل المدى." />
                    </div>
                    {r.ranges && r.ranges.length ? (
                        <Note>
                            {'المستثنى بعد دمج المتكرر: ' + r.ranges.map((range) => range.text + ' (' + ar(range.count) + ')').join('، ') + ' — المجموع ' + ar(r.excludedCount) + ' عنوان.'}
                        </Note>
                    ) : null}
                    {r.warnings && r.warnings.length ? (
                        <div className="nt-checks">
                            <p className="nt-checks-title" dir="rtl" lang="ar">راجع الاستثناءات</p>
                            <ul>
                                {r.warnings.map((warning, position) => (
                                    <li key={position} className="is-warn">
                                        <span className="nt-check-mark" aria-hidden="true">⚠</span>
                                        <span dir="rtl" lang="ar"><Bidi text={warning} /></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : null}
                    {r.gatewayNote ? <Note>{r.gatewayNote}</Note> : null}
                    <Note>
                        {'أول عنوان في الشبكة ' + r.firstHost + ' وآخر عنوان ' + r.lastHost + '. أي عنوان برّه المدى ده مش بيتوزع.'}
                    </Note>
                    <PrintButton />
                    <ClearInputs onClear={resetForm} />
                </Group>
            ) : null}
        </div>
    );
}
