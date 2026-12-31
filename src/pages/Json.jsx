import { useEffect, useState } from 'react';
import { ar, CopyButton, ErrorBox, Group, IdleHint, PageHead, RowActions } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const SAMPLE = '{"device":"switch","ports":[1,2,3],"up":true}';

// The browser reports a JSON problem in English with a character offset. This
// turns it into the same Arabic the rest of the page speaks, and says where the
// problem is in lines and columns so it can be found by eye.
function arabicJsonError(message, source) {
    const at = /position (\d+)/.exec(message);
    const position = at ? Number(at[1]) : null;
    const trimmed = source.replace(/\s+$/, '');
    const whereAt = (index) => {
        const before = source.slice(0, index);
        const line = before.split('\n').length;
        const column = index - before.lastIndexOf('\n');
        return ' · سطر ' + ar(line) + '، عمود ' + ar(column);
    };
    const where = position !== null ? whereAt(position) : '';
    const atEnd = position !== null && position >= trimmed.length;
    const previous = position !== null ? trimmed.slice(0, position).replace(/\s+$/, '').slice(-1) : '';
    const here = position !== null ? source.charAt(position) : '';

    if (/Unexpected end of JSON input/i.test(message) || atEnd) {
        return 'JSON ناقص: في قوس أو علامة مش مقفولة في الآخر' + where;
    }
    if (/Expected property name|Expected double-quoted property name/i.test(message)) {
        if (previous === ',') return 'فاصلة زيادة قبل قوس القفل، شيلها' + where;
        if (/[A-Za-z_]/.test(here)) return 'اسم الخاصية لازم يكون بين علامتين تنصيص' + where;
        return 'متوقع اسم خاصية هنا' + where;
    }
    if (/Expected ',' or '}'/i.test(message)) return 'متوقع فاصلة أو قوس القفل بعد القيمة' + where;
    if (/Expected ',' or ']'/i.test(message)) return 'متوقع فاصلة أو قوس مربع مقفول جوه القائمة' + where;
    if (/Unexpected non-whitespace character after JSON/i.test(message)) return 'في كلام بعد نهاية الـJSON، خليه كائن واحد بس' + where;
    if (/Bad control character/i.test(message)) return 'في حرف تحكم جوه النص، زي سطر جديد مش مسموح جوه علامات التنصيص' + where;
    if (/Unexpected token/i.test(message)) {
        const token = /Unexpected token (.+?)(?:,| in JSON|$)/.exec(message);
        const bad = token ? token[1].replace(/^['"]|['"]$/g, '') : here;
        if ((bad === ']' || bad === '}') && (previous === ',' || position === null)) {
            const comma = /,\s*[\]}]/.exec(source);
            if (previous === ',' || comma) {
                const index = position !== null ? position : comma.index + comma[0].length - 1;
                return 'فاصلة زيادة قبل قوس القفل، شيلها' + whereAt(index);
            }
        }
        return 'حرف مش متوقع' + (bad ? ' ("' + bad + '")' : '') + where;
    }
    return 'JSON فيه خطأ' + where;
}

export default function Json() {
    useEffect(() => {
        document.title = 'تنسيق JSON — Network toolkit';
    }, []);

    const [form, set] = useStoredForm('json', { text: '' });
    const text = form.text;
    const setText = set.text;
    const [output, setOutput] = useState(() => {
        try {
            return JSON.stringify(JSON.parse(text), null, 2);
        } catch (error) {
            return '';
        }
    });
    const [error, setError] = useState(null);
    const [info, setInfo] = useState('');

    function run(pretty, source = text) {
        setError(null);
        setInfo('');
        if (!source.trim()) {
            setOutput('');
            return;
        }
        try {
            const parsed = JSON.parse(source);
            const body = pretty ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed);
            setOutput(body);
            setInfo('JSON سليم · ' + ar(body.length) + ' حرف');
        } catch (problem) {
            setOutput('');
            setError(arabicJsonError(problem.message, source));
        }
    }

    return (
        <div className="nt-page">
            <PageHead rtl title="تنسيق JSON" fact="لما تاخد JSON من API أو لوج وعايز تقراه أو تتأكد إنه سليم" />

            <Group rtl label="الإدخال" heading="الصق JSON">
                <textarea
                    className="nt-input nt-area"
                    placeholder='{"host": "192.168.1.1", "port": 22}'
                    rows={8}
                    dir="ltr"
                    spellCheck="false"
                    value={text}
                    onChange={(event) => {
                        setText(event.target.value);
                        run(false, event.target.value);
                    }}
                />
                <RowActions>
                    <button type="button" className="nt-btn is-primary" onClick={() => run(true)}>نسّق</button>
                    <button type="button" className="nt-btn" onClick={() => run(false)}>صغّر</button>
                    <button type="button" className="nt-btn" onClick={() => { setText(''); setOutput(''); setError(null); setInfo(''); }}>امسح</button>
                </RowActions>
                {!form.text.trim() ? <IdleHint>الصق JSON هنا، وتشوفه منسّق، ولو فيه غلط بيقولك السطر.</IdleHint> : null}
                {error ? <ErrorBox error={error} hint="JSON فيه خطأ في السطر اللي فوق، راجع القوس أو الفاصلة." /> : null}
                {info ? <p className="nt-card-use">{info}</p> : null}
            </Group>

            <Group rtl label="الناتج" heading="النتيجة">
                <div className="nt-card">
                    <div className="nt-card-top">
                        <p className="nt-card-label" dir="rtl" lang="ar">الناتج</p>
                        <CopyButton text={output} label="JSON" />
                    </div>
                    <pre className="nt-code" dir="ltr">{output}</pre>
                </div>
            </Group>
        </div>
    );
}
