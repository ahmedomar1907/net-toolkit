import { useEffect } from 'react';
import { ClearInputs, CopyButton, ErrorBox, Field, Group, IdleHint, Note, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const MODES = [
    ['link', 'لينك كامل'],
    ['value', 'قيمة واحدة'],
    ['decode', 'فكّ الترميز'],
];

export default function Url() {
    useEffect(() => {
        document.title = 'ترميز URL — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('url', { text: '', mode: 'link' });
    const text = form.text;
    const mode = form.mode || 'link';
    const setText = set.text;
    const setMode = set.mode;

    let output = '';
    let failed = false;
    try {
        if (mode === 'decode') output = decodeURIComponent(text);
        else if (mode === 'value') output = encodeURIComponent(text);
        // A whole link keeps its structure: :// ? & = # stay as they are and
        // only the characters that actually break it are encoded.
        else output = encodeURI(text);
    } catch (error) {
        failed = true;
    }

    const hint = mode === 'link'
        ? 'اللينك كامل: بنرمّز المسافات والعربي والحروف اللي بتكسر اللينك، وبنسيب علامات اللينك نفسها مكانها.'
        : mode === 'value'
            ? 'قيمة واحدة جوه اللينك: كل حاجة بتترمّز، حتى المسافة وعلامة & والشرطة المائلة، فالقيمة توصل زي ما هي.'
            : 'بنرجّع اللينك من الترميز لأصله.';

    return (
        <div className="nt-page">
            <PageHead rtl title="ترميز URL" fact="لينك فيه مسافات أو & وبيتكسر؟ رمّزه، أو فك ترميز لينك جاي لك" />

            <Group rtl label="الإدخال" heading="عندك إيه؟">
                <div className="nt-chips">
                    {MODES.map(([value, label]) => (
                        <button key={value} type="button" className={'nt-chip' + (mode === value ? ' is-on' : '')} aria-pressed={mode === value ? 'true' : 'false'} onClick={() => setMode(value)}>
                            {label}
                        </button>
                    ))}
                </div>
                <Field label="النص أو الرابط" value={text} placeholder="https://example.com/a b?x=1&y=2" hint={hint} onChange={setText} />
                {!text.trim() ? <IdleHint>الصق الرابط أو النص، وتشوفه مرمّز أو مفكوك على طول.</IdleHint> : null}
                {failed ? <ErrorBox error="الترميز ده مش صحيح" hint="في % مش متبوع برقمين، راجع النص." /> : null}
                <ClearInputs onClear={resetForm} />
            </Group>

            <Group rtl label="الناتج" heading="النتيجة">
                <div className="nt-card">
                    <div className="nt-card-top">
                        <p className="nt-card-label" dir="rtl" lang="ar">الناتج</p>
                        <CopyButton text={output} label="URL" />
                    </div>
                    <pre className="nt-code" dir="ltr">{output}</pre>
                </div>
                <Note>لو بتبني لينك لـAPI، رمّز كل قيمة لوحدها (وضع «قيمة واحدة») وبعدين جمّعهم، عشان & اللي جوه القيمة ماتتقريش كفاصل باراميتر.</Note>
            </Group>
        </div>
    );
}
