import { useEffect, useMemo } from 'react';
import { COMMANDS } from '../data/data-commands.js';
import Bidi from '../bidi.jsx';
import { ar, arCount, ClearInputs, CopyButton, Field, Group, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const DEFAULTS = { id: 'ipconfig', variant: 0, target: '' };

const osName = (os) => (os === 'Both' ? 'الاتنين' : os === 'Windows' ? 'ويندوز' : 'لينكس');

function buildCommand(command, variantIndex, target) {
    if (!command) return '';
    const variant = command.variants[variantIndex];
    const flag = variant ? variant.flag : '';
    const host = command.target ? target.trim() : '';
    const parts = [];
    if (command.variantPos === 'after') {
        parts.push(command.name);
        if (host) parts.push(host);
        if (flag) parts.push(flag);
    } else {
        parts.push(command.name);
        if (flag) parts.push(flag);
        if (host) parts.push(host);
    }
    return parts.join(' ');
}

export default function Commands() {
    useEffect(() => {
        document.title = 'مرجع الأوامر — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('commands', DEFAULTS);
    const command = useMemo(() => COMMANDS.find((item) => item.id === form.id) || COMMANDS[0], [form.id]);
    const variantIndex = Math.min(form.variant, Math.max(0, command.variants.length - 1));
    const ready = buildCommand(command, variantIndex, form.target);

    function pick(id) {
        set.id(id);
        set.variant(0);
    }

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="مرجع الأوامر"
               
                fact={'الأوامر اللي بتتكتب كل يوم في الدعم، كل واحد بشرح عربي وسبب استخدامه، ومولّد يطلعلك الأمر جاهز للنسخ. ' + ar(COMMANDS.length) + ' أمر.'}
            />

            <Group rtl label="المولّد" heading="طلع الأمر جاهز">
                <div className="nt-field">
                    <label className="nt-field-inner">
                        <span className="nt-field-label" dir="rtl" lang="ar">اختار الأمر</span>
                        <select className="nt-input" value={command.id} onChange={(event) => pick(event.target.value)}>
                            {COMMANDS.map((item) => (
                                <option key={item.id} value={item.id}>{item.name + ' — ' + osName(item.os)}</option>
                            ))}
                        </select>
                    </label>
                </div>
                {command.target ? (
                    <Field
                        label={command.target.label}
                        value={form.target}
                        placeholder={command.target.placeholder}
                        hint="اكتب العنوان أو الاسم، والمولّد يحطه في مكانه الصح."
                        onChange={set.target}
                    />
                ) : null}
                {command.variants.length ? (
                    <div className="nt-chips">
                        {command.variants.map((variant, index) => (
                            <button
                                key={variant.flag}
                                type="button"
                                className={'nt-chip' + (index === variantIndex ? ' is-on' : '')}
                                aria-pressed={index === variantIndex ? 'true' : 'false'}
                                onClick={() => set.variant(index)}
                            >
                                <Bidi text={variant.flag} />
                            </button>
                        ))}
                    </div>
                ) : null}
                <div className="nt-card">
                    <div className="nt-card-top">
                        <p className="nt-card-label" dir="rtl" lang="ar">الأمر</p>
                        <CopyButton text={ready} label="الأمر" />
                    </div>
                    <pre className="nt-code" dir="ltr">{ready}</pre>
                    <p className="nt-card-ar" dir="rtl" lang="ar"><Bidi text={command.ar} /></p>
                </div>
                <ClearInputs onClear={resetForm} />
            </Group>

            <Group rtl label="المرجع" heading={arCount(COMMANDS.length, { one: 'أمر واحد', two: 'أمرين', few: 'أوامر', many: 'أمر' })}>
                <div className="nt-cards">
                    {COMMANDS.map((item) => (
                        <div className="nt-card" key={item.id}>
                            <div className="nt-card-top">
                                <p className="nt-card-label" dir="ltr">{item.name}</p>
                                <CopyButton text={item.name} label={item.name} />
                            </div>
                            <p className="nt-card-use" dir="rtl" lang="ar"><Bidi text={item.ar} /></p>
                            <p className="nt-card-ar" dir="rtl" lang="ar"><Bidi text={'امتى تستخدمه: ' + item.when} /></p>
                            {item.variants.length ? (
                                <ul className="nt-cmd-flags">
                                    {item.variants.map((variant) => (
                                        <li key={variant.flag}>
                                            <code dir="ltr">{variant.flag}</code>
                                            <span dir="rtl" lang="ar"><Bidi text={variant.ar} /></span>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                            {item.examples.length ? (
                                <div className="nt-cmd-examples">
                                    {item.examples.map((example) => (
                                        <div className="nt-cmd-example" key={example}>
                                            <code dir="ltr">{example}</code>
                                            <CopyButton text={example} label={item.name} />
                                        </div>
                                    ))}
                                </div>
                            ) : null}
                        </div>
                    ))}
                </div>
            </Group>
        </div>
    );
}
