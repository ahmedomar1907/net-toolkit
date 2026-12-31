import { useEffect, useMemo, useState } from 'react';
import { generate } from '../lib/password.js';
import { useStoredForm } from '../lib/persist.js';
import { ClearInputs, CopyButton, Group, PageHead, Slider } from '../ui.jsx';

const OPTIONS = [
    { key: 'upper', label: 'A-Z' },
    { key: 'lower', label: 'a-z' },
    { key: 'digits', label: '0-9' },
    { key: 'symbols', label: '!@#$' },
    { key: 'avoidAmbiguous', label: 'من غير حروف متشابهة' },
];

export default function Password() {
    useEffect(() => {
        document.title = 'مولّد باسورد — Network toolkit';
    }, []);

    const [form, set, reset] = useStoredForm('password', {
        upper: true,
        lower: true,
        digits: true,
        symbols: true,
        avoidAmbiguous: false,
        length: 18,
    });
    const options = form;
    const length = form.length;
    const [round, setRound] = useState(0);

    const result = useMemo(() => generate({ ...options, length, round }), [options, length, round]);

    function toggle(key) {
        set[key](!form[key]);
    }

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="مولّد باسورد"
               
                fact="محتاج باسورد قوي لجهاز أو حساب، بيتولد على جهازك ومش بيتبعت لأي حد"
            />

            <Group rtl label="الخيارات" heading="الطول ونوع الحروف">
                <div className="nt-chips">
                    {OPTIONS.map((option) => (
                        <button
                            key={option.key}
                            type="button"
                            className={'nt-chip' + (options[option.key] ? ' is-on' : '')}
                            aria-pressed={options[option.key] ? 'true' : 'false'}
                            onClick={() => toggle(option.key)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
                <Slider label="طول الباسورد" min={8} max={48} value={length} onInput={set.length} />
                <button type="button" className="nt-add" onClick={() => setRound(round + 1)}>ولّد واحد تاني</button>
                <ClearInputs onClear={reset} />
            </Group>

            <Group rtl label="النتيجة" heading="الباسورد">
                <div className="nt-card">
                    <div className="nt-card-top">
                        <p className="nt-card-label" dir="rtl" lang="ar">{'الطول ' + length}</p>
                        <CopyButton text={result.ok ? result.password : ''} label="الباسورد" />
                    </div>
                    <p className="nt-pass" dir="ltr">{result.ok ? result.password : ''}</p>
                    <div className="nt-strength">
                        {result.ok ? (
                            <>
                                <div className={'nt-strength-track nt-tone-' + result.strength.tone}>
                                    <i style={{ width: result.strength.percent + '%' }} />
                                </div>
                                <p className="nt-card-use">
                                    {result.strength.label + ' · حوالي ' + result.strength.bits + ' بت من ' + result.pool + ' حرف ممكن'}
                                </p>
                            </>
                        ) : (
                            <p className="nt-error-text">{result.error}</p>
                        )}
                    </div>
                    <p className="nt-card-ar" dir="rtl" lang="ar">الباسورد بيتولد في المتصفح، ومش بيتبعت لأي مكان.</p>
                </div>
            </Group>
        </div>
    );
}
