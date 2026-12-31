// The small set of pieces every page is built from. Same class names as the
// design, so the stylesheet is the whole visual definition.
import { useEffect, useState } from 'react';
import Bidi from './bidi.jsx';
import { EmptyArt } from './art.jsx';

// Arabic text with Latin tokens inside it goes through Bidi, so each Latin
// token is isolated and the line never mixes direction.
export const DIGITS = '٠١٢٣٤٥٦٧٨٩';
export const ar = (value) => String(value).replace(/[0-9]/g, (digit) => DIGITS[Number(digit)]);
// A label that carries Arabic reads right to left even when its first word is
// a Latin term: «prefix أو الماسك» starts with prefix on the right.
export function dirOf(value) {
    return /[\u0600-\u06FF]/.test(String(value == null ? '' : value)) ? 'rtl' : 'ltr';
}

// Arabic counts: 1 has its own word, 2 has its own form, 3-10 take the plural,
// 11 and up go back to the singular.
export function arCount(n, { one, two, few, many }) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return ar(n) + ' ' + few;
    return ar(n) + ' ' + many;
}

function T({ value }) {
    return typeof value === 'string' ? <Bidi text={value} /> : value;
}

// One toast for every copy on the page: the button itself only flashes a tick.
export function toast(message) {
    window.dispatchEvent(new CustomEvent('nt-toast', { detail: message }));
}

export async function copyText(text, message = 'اتنسخ') {
    try {
        await navigator.clipboard.writeText(text);
        toast(message);
        return true;
    } catch (error) {
        const area = document.createElement('textarea');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        area.value = text;
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (inner) {
            ok = false;
        }
        area.remove();
        if (ok) toast(message);
        return ok;
    }
}

// Icon-only copy for a dense row: same feedback, no room taken.
export function Toast() {
    const [message, setMessage] = useState(null);
    useEffect(() => {
        let timer = null;
        function onToast(event) {
            setMessage(event.detail || 'اتنسخ');
            clearTimeout(timer);
            timer = setTimeout(() => setMessage(null), 1600);
        }
        window.addEventListener('nt-toast', onToast);
        return () => {
            window.removeEventListener('nt-toast', onToast);
            clearTimeout(timer);
        };
    }, []);
    if (!message) return null;
    return <div className="nt-toast" role="status">{message}</div>;
}

// The four octets with their eight bits each: network bits in colour, host
// bits grey, so the split is visible without doing the maths in your head.
export function OctetStrip({ octets, prefix }) {
    return (
        <div className="nt-octets">
            {octets.map((value, octetIndex) => (
                <div className="nt-octet" key={octetIndex}>
                    <span className="nt-octet-value" dir="ltr">{value}</span>
                    <span className="nt-octet-bits" dir="ltr">
                        {value.toString(2).padStart(8, '0').split('').map((bit, bitIndex) => {
                            const position = octetIndex * 8 + bitIndex;
                            return (
                                <span key={bitIndex} className={position < prefix ? 'nt-bit-cell is-net' : 'nt-bit-cell'}>{bit}</span>
                            );
                        })}
                    </span>
                </div>
            ))}
        </div>
    );
}

export function CopyIcon({ text, label = 'القيمة' }) {
    const [state, setState] = useState('idle');
    async function onClick() {
        const ok = await copyText(text);
        setState(ok ? 'done' : 'failed');
        setTimeout(() => setState('idle'), 1400);
    }
    return (
        <button
            type="button"
            className={'nt-copy-icon' + (state === 'done' ? ' is-done' : '')}
            aria-label={'نسخ ' + label}
            title={'نسخ ' + label}
            onClick={onClick}
        >
            {state === 'done' ? '✓' : state === 'failed' ? '!' : '⧉'}
        </button>
    );
}

// Results read as a dense table from 768px up and as cards under it, from the
// same markup, so there is one place the numbers are written.
export function ResultTable({ rows }) {
    return (
        <table className="nt-results" dir="rtl">
            <tbody>
                {rows.map((row) => (
                    <tr key={row.label}>
                        <th scope="row" dir={dirOf(row.label)}><T value={row.label} /></th>
                        <td dir="ltr"><span className="nt-results-value">{row.value}</span></td>
                        <td className="nt-results-copy"><CopyIcon text={row.value} label={row.label} /></td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export function CopyButton({ text, label = 'القيمة' }) {
    const [state, setState] = useState('idle');
    async function onClick() {
        const ok = await copyText(text);
        setState(ok ? 'done' : 'failed');
        setTimeout(() => setState('idle'), 1400);
    }
    return (
        <button type="button" className={'nt-copy' + (state === 'done' ? ' is-done' : '')} aria-label={'نسخ ' + label} onClick={onClick}>
            {state === 'done' ? 'اتنسخ' : state === 'failed' ? 'حاول تاني' : 'نسخ'}
        </button>
    );
}

// A plan is something a technician takes to the rack, so it has to leave the
// screen: the print stylesheet drops the chrome and keeps the result.
export function PrintButton({ label = 'طباعة الخطة', hint = 'تطلع ورقة فيها الشبكة والنتيجة، مناسبة تاخدها معاك أو تحوّلها PDF من نافذة الطباعة.' }) {
    return (
        <div className="nt-print-block">
            <button type="button" className="nt-btn" onClick={() => window.print()}>{label}</button>
            <span className="nt-field-hint" dir="rtl" lang="ar">{hint}</span>
        </div>
    );
}

export function PageHead({ title, titleEn, fact, intro, rtl = false, children }) {
    return (
        <header className="nt-page-head" dir={rtl ? 'rtl' : undefined}>
            <h1 className="nt-page-title" dir={rtl ? 'rtl' : undefined} lang={rtl ? 'ar' : undefined}><T value={title} /></h1>
            {titleEn ? <p className="nt-page-en" dir="ltr">{titleEn}</p> : null}
            {fact ? <p className="nt-page-fact" dir={rtl ? 'rtl' : undefined} lang={rtl ? 'ar' : undefined}><T value={fact} /></p> : null}
            {intro ? <p className="nt-page-intro" dir={rtl ? 'rtl' : undefined} lang={rtl ? 'ar' : undefined}><T value={intro} /></p> : null}
            {children}
        </header>
    );
}

export function Group({ label, heading, children, rtl = false }) {
    const dir = rtl ? 'rtl' : undefined;
    const lang = rtl ? 'ar' : undefined;
    return (
        <section className="nt-group">
            <p className="nt-group-label" dir={dir} lang={lang}><T value={label} /></p>
            {heading ? <h2 className="nt-group-title" dir={dir} lang={lang}><T value={heading} /></h2> : null}
            {children}
        </section>
    );
}

export function Card({ label, value, ar, use, copy = true, children }) {
    return (
        <div className="nt-card">
            <div className="nt-card-top">
                <p className="nt-card-label" dir={dirOf(label)}><T value={label} /></p>
                {copy ? <CopyButton text={value} label={label} /> : null}
            </div>
            {value !== undefined ? <p className="nt-card-value" dir="ltr">{value}</p> : null}
            {use ? <p className="nt-card-use" dir={dirOf(use)}><T value={use} /></p> : null}
            {ar ? <p className="nt-card-ar" dir="rtl" lang="ar"><T value={ar} /></p> : null}
            {children}
        </div>
    );
}

export function Pairs({ rows }) {
    return (
        <dl className="nt-pairs">
            {rows.map((row) => (
                <div key={row[0]}>
                    <dt dir="auto">{row[0]}</dt>
                    <dd dir="ltr">{row[1]}</dd>
                </div>
            ))}
        </dl>
    );
}

export function ErrorBox({ error, hint }) {
    return (
        <div className="nt-error">
            <p className="nt-error-title">راجع الإدخال</p>
            <p className="nt-error-text" dir="auto"><T value={error} /></p>
            {hint ? <p className="nt-error-ar" dir="rtl" lang="ar"><T value={hint} /></p> : null}
        </div>
    );
}

// A tool that has not been typed into yet says what to type. It is not an
// error: an empty box is the normal state now that nothing is prefilled.
export function IdleHint({ children }) {
    return <p className="nt-idle" dir="rtl" lang="ar"><T value={children} /></p>;
}

export function Note({ children }) {
    return (
        <div className="nt-note">
            <p className="nt-note-title">ملاحظة</p>
            <p className="nt-note-ar" dir="rtl" lang="ar"><T value={children} /></p>
        </div>
    );
}

export function Empty({ children }) {
    return (
        <div className="nt-empty-wrap">
            <EmptyArt />
            <p className="nt-empty" dir="rtl" lang="ar"><T value={children} /></p>
        </div>
    );
}

export function Field({ label, value, onChange, onCommit, placeholder = '', hint, inputMode = 'text', type = 'text', step, invalid = false, error = null, errorId }) {
    return (
        <div className="nt-field">
            <label className="nt-field-inner">
                <span className="nt-field-label" dir={dirOf(label)}><T value={label} /></span>
                <input
                    className={'nt-input' + (invalid ? ' is-invalid' : '')}
                    aria-invalid={invalid ? 'true' : undefined}
                    aria-describedby={invalid && errorId ? errorId : undefined}
                    type={type}
                    step={step}
                    inputMode={inputMode}
                    placeholder={placeholder}
                    value={value}
                    dir="ltr"
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck="false"
                    onChange={(event) => onChange(event.target.value)}
                    onBlur={onCommit ? (event) => onCommit(event.target.value) : undefined}
                    onKeyDown={onCommit ? (event) => { if (event.key === 'Enter') onCommit(event.target.value); } : undefined}
                />
            </label>
            {invalid && error ? (
                <span className="nt-field-error" id={errorId} dir="rtl" lang="ar"><T value={error} /></span>
            ) : hint ? (
                <span className="nt-field-hint" dir="rtl" lang="ar"><T value={hint} /></span>
            ) : null}
        </div>
    );
}

export function Stepper({ label, value, hint, onDecrease, onIncrease }) {
    return (
        <div className="nt-stepper">
            <button type="button" className="nt-step-btn" aria-label={'Decrease ' + label} onClick={onDecrease}>−</button>
            <span className="nt-step-value" dir="ltr">{value}</span>
            <button type="button" className="nt-step-btn" aria-label={'Increase ' + label} onClick={onIncrease}>+</button>
            {hint ? <span className="nt-step-hint" dir="rtl" lang="ar"><T value={hint} /></span> : null}
        </div>
    );
}

export function Slider({ label, min, max, value, onInput }) {
    return (
        <input
            className="nt-range"
            type="range"
            min={min}
            max={max}
            value={value}
            aria-label={label}
            onChange={(event) => onInput(Number(event.target.value))}
        />
    );
}

export function Segmented({ label, value, options, onChange }) {
    return (
        <div className="nt-switch" role="group" aria-label={label}>
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    className={option.value === value ? 'nt-switch-btn is-on' : 'nt-switch-btn'}
                    onClick={() => onChange(option.value)}
                >
                    <T value={option.label} />
                </button>
            ))}
        </div>
    );
}

export function Chips({ options, isOn, onToggle }) {
    return (
        <div className="nt-chips">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    className={'nt-chip' + (isOn(option.value) ? ' is-on' : '')}
                    aria-pressed={isOn(option.value) ? 'true' : 'false'}
                    onClick={() => onToggle(option.value)}
                >
                    <T value={option.label} />
                </button>
            ))}
        </div>
    );
}

export function Progress({ done, total, label }) {
    const percent = total ? Math.round((done / total) * 100) : 0;
    return (
        <div className="nt-progress">
            <div className="nt-bar"><i style={{ width: percent + '%' }} /></div>
            <span className="nt-bar-label" dir={label ? 'rtl' : undefined} lang={label ? 'ar' : undefined}>{label || <Fraction top={ar(done)} bottom={ar(total)} />}</span>
        </div>
    );
}

// A fraction such as 9 / 10. Arabic-Indic digits are AN in the bidi
// algorithm, so the separator between two of them inherits RTL and the pair
// renders reversed. Flexbox orders the three parts itself, left to right,
// so the number always reads the way it was written.
export function Fraction({ top, bottom }) {
    return (
        <span className="nt-frac" dir="ltr">
            <bdi>{top}</bdi>
            <span className="nt-frac-bar">/</span>
            <bdi>{bottom}</bdi>
        </span>
    );
}

// The quiet «امسح» inside a tool: it only clears what that one tool saved.
export function ClearInputs({ onClear }) {
    const [state, setState] = useState('idle');
    function onClick() {
        onClear();
        setState('done');
        setTimeout(() => setState('idle'), 1400);
    }
    return (
        <div className="nt-clear-row">
            <button type="button" className={'nt-clear' + (state === 'done' ? ' is-done' : '')} onClick={onClick}>
                {state === 'done' ? 'اتمسح' : 'امسح'}
            </button>
        </div>
    );
}

export function RowActions({ children }) {
    return <div className="nt-row-actions">{children}</div>;
}
