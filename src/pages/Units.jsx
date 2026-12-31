import { useEffect, useMemo, useState } from 'react';
import { DATA_UNITS, SPEED_UNITS, convertData, convertSpeed, parseAmount } from '../lib/units.js';
import { Card, ClearInputs, ErrorBox, Field, Group, IdleHint, Note, PageHead, Segmented } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

export default function Units() {
    useEffect(() => {
        document.title = 'تحويل وحدات — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('units', { mode: 'data', amount: '', unit: 'GB' });
    const mode = form.mode;
    const amount = form.amount;
    const unit = form.unit;
    const setMode = set.mode;
    const setAmount = set.amount;
    const setUnit = set.unit;

    const units = mode === 'data' ? DATA_UNITS : SPEED_UNITS;
    const parsed = useMemo(() => parseAmount(amount), [amount]);
    const result = useMemo(() => {
        if (!parsed.ok) return parsed;
        return mode === 'data' ? convertData(parsed.value, unit) : convertSpeed(parsed.value, unit);
    }, [parsed, mode, unit]);

    function changeMode(value) {
        setMode(value);
        setUnit(value === 'data' ? 'GB' : 'Mbps');
    }

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="تحويل وحدات"
               
                fact="1 GB = 1000 MB عشري، و1 GiB = 1024 MiB بيناري — لما تحسب مساحة أو سرعة وتلاقي رقم مختلف عن المكتوب"
            />

            <Group rtl label="الخطوة ١" heading="بتحوّل إيه؟">
                <Segmented
                    label="نوع الوحدة"
                    value={mode}
                    options={[{ value: 'data', label: 'تخزين' }, { value: 'speed', label: 'سرعة' }]}
                    onChange={changeMode}
                />
                <Field label="القيمة" value={amount} placeholder="1" inputMode="decimal" hint="اكتب الرقم اللي عايز تحوله." onChange={setAmount} />
                <select className="nt-input" aria-label="الوحدة" value={unit} onChange={(event) => setUnit(event.target.value)}>
                    {units.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
                <ClearInputs onClear={resetForm} />
            </Group>

            {!amount.trim() ? (
                <IdleHint>اكتب الرقم، وتشوفه بكل الوحدات التانية على طول.</IdleHint>
            ) : !parsed.ok ? (
                <ErrorBox error={parsed.error} hint="اكتب رقم صحيح، زي 1 أو 1.5." />
            ) : !result.ok ? (
                <ErrorBox error={result.error} />
            ) : (
                <>
                    <div className="nt-cards">
                        {result.rows.filter((row) => row.id !== unit).map((row) => (
                            <Card key={row.id} label={row.label} value={row.value} ar={row.ar} />
                        ))}
                    </div>
                    <Note>
                        {mode === 'data'
                            ? 'الفرق بين kB وKiB هو سبب إن الهارد 500GB بيظهر 465GB في ويندوز.'
                            : '8 ميجابت في الثانية = 1 ميجابايت في الثانية، وده أهم تحويل في السرعات.'}
                    </Note>
                </>
            )}
        </div>
    );
}
