import { useEffect } from 'react';
import { ar, Card, ClearInputs, ErrorBox, Field, Group, IdleHint, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

// The value a datetime-local field wants, in the phone's own timezone.
function localInput(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate())
        + 'T' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}

export default function Time() {
    useEffect(() => {
        document.title = 'وقت يونكس — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('time', {
        mode: 'toDate',
        value: '',
        dateText: '',
    });
    const mode = form.mode || 'toDate';
    const value = form.value;
    const dateText = form.dateText || '';
    const setValue = set.value;
    const setDateText = set.dateText;
    const setMode = set.mode;

    function useNow() {
        const now = new Date();
        setValue(String(Math.floor(now.getTime() / 1000)));
        setDateText(localInput(now));
    }

    // timestamp -> date
    const raw = String(value || '').trim();
    const valid = raw !== '' && /^\d+$/.test(raw);
    const ms = valid ? (raw.length > 10 ? Number(raw) : Number(raw) * 1000) : 0;
    const date = valid ? new Date(ms) : null;
    const inRange = Boolean(date && !Number.isNaN(date.getTime()));

    // date -> timestamp
    const picked = dateText ? new Date(dateText) : null;
    const dateOk = Boolean(picked && !Number.isNaN(picked.getTime()));
    const pickedMs = dateOk ? picked.getTime() : 0;

    return (
        <div className="nt-page">
            <PageHead rtl title="وقت يونكس" fact="لوج فيه رقم زي 1700000000 ومش عارف ده امتى، أو عندك تاريخ وعايز الـtimestamp بتاعه" />

            <Group rtl label="الإدخال" heading="الاتجاه">
                <div className="nt-chips">
                    {[['toDate', 'من timestamp لتاريخ'], ['toUnix', 'من تاريخ لـtimestamp']].map(([option, label]) => (
                        <button
                            key={option}
                            type="button"
                            className={'nt-chip' + (mode === option ? ' is-on' : '')}
                            aria-pressed={mode === option ? 'true' : 'false'}
                            onClick={() => setMode(option)}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {mode === 'toDate' ? (
                    <Field
                        label="timestamp بالثواني"
                        value={value}
                        placeholder="1767225600"
                        hint="الوقت بالثواني من 1970. الأداة بتفهم الميلي ثانية كمان."
                        onChange={setValue}
                    />
                ) : (
                    <Field
                        label="التاريخ والوقت بتوقيت جهازك"
                        type="datetime-local"
                        step="1"
                        value={dateText}
                        placeholder="2026-01-01T00:00:00"
                        hint="اختار التاريخ والوقت لحد الثانية، والتحويل بيحصل على طول."
                        onChange={setDateText}
                    />
                )}
                <button type="button" className="nt-btn" onClick={useNow}>استخدم الوقت الحالي</button>
                <ClearInputs onClear={() => { resetForm(); useNow(); }} />
            </Group>

            {mode === 'toDate' ? (
                raw === '' ? (
                    <IdleHint>اكتب timestamp بالثواني أو الميلي ثانية، وتشوف التاريخ، أو دوس «استخدم الوقت الحالي».</IdleHint>
                ) : !valid && raw !== '' ? (
                    <ErrorBox error="ده مش timestamp" hint="لازم أرقام بس، بالثواني أو الميلي ثانية." />
                ) : valid && !inRange ? (
                    <ErrorBox error="خارج النطاق" hint="التاريخ ده خارج النطاق اللي المتصفح بيفهمه." />
                ) : inRange ? (
                    <div className="nt-cards">
                        <Card label="وقت جهازك" value={date.toLocaleString()} ar="الوقت بتوقيت جهازك." />
                        <Card label="UTC" value={date.toUTCString()} ar="نفس اللحظة بتوقيت UTC، وده اللي بيتكتب في اللوجز." />
                        <Card label="ISO 8601" value={date.toISOString()} ar="الشكل اللي بتستخدمه أغلب APIs." />
                        <Card label="ثواني" value={String(Math.floor(ms / 1000))} ar="timestamp بالثواني." />
                        <Card label="ميلي ثانية" value={String(ms)} ar="timestamp بالميلي ثانية." />
                    </div>
                ) : null
            ) : (
                !dateOk && dateText ? (
                    <ErrorBox error="التاريخ ده مش مفهوم" hint="اختار تاريخ ووقت صحيحين من الحقل." />
                ) : dateOk ? (
                    <div className="nt-cards">
                        <Card label="timestamp بالثواني" value={String(Math.floor(pickedMs / 1000))} ar="ده الرقم اللي تحطه في اللوج أو الـAPI." />
                        <Card label="timestamp بالميلي ثانية" value={String(pickedMs)} ar="نفس اللحظة، بس بالميلي ثانية." />
                        <Card label="UTC" value={picked.toUTCString()} ar="نفس اللحظة بتوقيت UTC." />
                        <Card label="ISO 8601" value={picked.toISOString()} ar="الشكل اللي بتستخدمه أغلب APIs." />
                        <Card label="الفرق عن دلوقتي" value={relative(pickedMs)} ar="الوقت ده قبل أو بعد دلوقتي بكام." />
                    </div>
                ) : null
            )}
        </div>
    );
}

// A plain-language gap, so a date in the past or future reads as what it is.
function relative(targetMs) {
    const diff = Math.round((targetMs - Date.now()) / 1000);
    const abs = Math.abs(diff);
    const units = [
        ['سنة', 31536000],
        ['شهر', 2592000],
        ['يوم', 86400],
        ['ساعة', 3600],
        ['دقيقة', 60],
        ['ثانية', 1],
    ];
    for (const [name, seconds] of units) {
        if (abs >= seconds || name === 'ثانية') {
            const count = Math.floor(abs / seconds);
            const text = ar(count) + ' ' + name;
            return diff < 0 ? 'فارق ' + text + ' قبل دلوقتي' : 'بعد ' + text;
        }
    }
    return 'دلوقتي';
}
