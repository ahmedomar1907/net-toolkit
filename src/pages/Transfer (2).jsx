import { useEffect, useMemo, useState } from 'react';
import { transferTime } from '../lib/transfer.js';
import { Card, ClearInputs, ErrorBox, Field, Group, IdleHint, Note, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const SIZE_UNITS = ['KB', 'MB', 'GB', 'TB', 'KiB', 'MiB', 'GiB', 'TiB'];
const SPEED_UNITS = ['Mbps', 'Gbps', 'MB/s'];

function ChipRow({ values, value, onPick }) {
    return (
        <div className="nt-chips">
            {values.map((item) => (
                <button
                    key={item}
                    type="button"
                    className={'nt-chip' + (item === value ? ' is-on' : '')}
                    aria-pressed={item === value ? 'true' : 'false'}
                    onClick={() => onPick(item)}
                >
                    {item}
                </button>
            ))}
        </div>
    );
}

export default function Transfer() {
    useEffect(() => {
        document.title = 'وقت نقل ملف — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('transfer', { size: '', sizeUnit: 'GB', speed: '', speedUnit: 'Mbps' });
    const size = form.size;
    const sizeUnit = form.sizeUnit;
    const speed = form.speed;
    const speedUnit = form.speedUnit;
    const setSize = set.size;
    const setSizeUnit = set.sizeUnit;
    const setSpeed = set.speed;
    const setSpeedUnit = set.speedUnit;
    const idle = !size.trim() || !speed.trim();

    const result = useMemo(() => transferTime({ size, sizeUnit, speed, speedUnit }), [size, sizeUnit, speed, speedUnit]);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="وقت نقل ملف"
               
                fact="عندك ملف بحجم معين وخط بسرعة معينة وعايز تعرف هياخد وقت قد إيه"
            />

            <Group rtl label="الخطوة ١" heading="الملف">
                <Field
                    label="حجم الملف"
                    value={size}
                    placeholder="4"
                    inputMode="decimal"
                    hint="حجم الملف، زي 4 أو 1.5. GB هنا 1000 MB زي أداة الوحدات، ولو الحجم مكتوب بالـ1024 اختار GiB."
                    onChange={setSize}
                    invalid={!idle && !result.ok && (result.errors || []).some((row) => row.field === 'size')}
                    error={(!idle && !result.ok && (result.errors || []).some((row) => row.field === 'size')) ? (result.errors || []).find((row) => row.field === 'size').error : null}
                    errorId="transfer-size-error"
                />
                <ChipRow values={SIZE_UNITS} value={sizeUnit} onPick={setSizeUnit} />
            </Group>

            <Group rtl label="الخطوة ٢" heading="الخط">
                <Field
                    label="سرعة الخط"
                    value={speed}
                    placeholder="100"
                    inputMode="decimal"
                    hint="سرعة الخط زي ما مكتوبة في العقد أو على الراوتر."
                    onChange={setSpeed}
                    invalid={!idle && !result.ok && (result.errors || []).some((row) => row.field === 'speed')}
                    error={(!idle && !result.ok && (result.errors || []).some((row) => row.field === 'speed')) ? (result.errors || []).find((row) => row.field === 'speed').error : null}
                    errorId="transfer-speed-error"
                />
                <ChipRow values={SPEED_UNITS} value={speedUnit} onPick={setSpeedUnit} />
                <ClearInputs onClear={resetForm} />
            </Group>

            {idle ? (
                <IdleHint>اكتب حجم الملف وسرعة الخط، وتشوف مدة النقل على طول.</IdleHint>
            ) : !result.ok ? (
                <ErrorBox
                    error={(result.errors || []).length > 1 ? (result.errors || []).map((row) => row.error).join(' — ') : result.error}
                    hint="الحجم والسرعة الاتنين بيتراجعوا مع بعض: أرقام أكبر من صفر، ووحدة لكل واحد."
                />
            ) : (
                <>
                    <div className="nt-cards">
                        <Card label="على خط مثالي" value={result.theoretical} ar="الحساب النظري: الحجم بالبت مقسوم على سرعة الخط." />
                        <Card label="احسب على" value={result.realistic} ar="الواقع أقل شوية بسبب overhead، فاحسب على 85% من السرعة." />
                        <Card label="بسرعة" value={result.speedText} ar="السرعة اللي حسبنا عليها." />
                        <Card label="الحجم بالبايت" value={String(Math.round(result.bytes))} ar="نفس الحجم بالبايت." />
                    </div>
                    <Note>السرعة بالبت في الثانية والحجم بالبايت، وده الفرق اللي بيخلي الناس تفتكر إن النت أبطأ من سرعته. الوحدات هنا هي نفسها في أداة الوحدات: KB و MB و GB عشري (1000)، و KiB و MiB و GiB بالـ1024. الـGB العشري هو اللي بيكتبه مصنّع الهارد والخط، والـGiB هو اللي ويندوز بيقيس بيه.</Note>
                </>
            )}
        </div>
    );
}
