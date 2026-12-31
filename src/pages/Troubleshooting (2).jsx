import { useEffect, useState } from 'react';
import { SYMPTOMS } from '../data/data.js';
import Bidi from '../bidi.jsx';
import { CopyButton, Group, PageHead } from '../ui.jsx';

export default function Troubleshooting() {
    useEffect(() => {
        document.title = 'تشخيص الأعطال — Network toolkit';
    }, []);

    const [open, setOpen] = useState({ 'no-internet': true });

    function toggle(id) {
        setOpen((current) => ({ ...current, [id]: !current[id] }));
    }

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="تشخيص الأعطال"
               
                fact="النت واقف أو الجهاز مش شايف الشبكة؟ امشي على الفحص خطوة خطوة بأوامر ويندوز ولينكس"
            />

            <Group rtl label="الخطوة ١" heading="اختار العرض">
                <div className="nt-acc-list">
                    {SYMPTOMS.map((symptom) => {
                        const isOpen = Boolean(open[symptom.id]);
                        return (
                            <div key={symptom.id} className={isOpen ? 'nt-acc is-open' : 'nt-acc'}>
                                <button type="button" className="nt-acc-head" aria-expanded={isOpen} onClick={() => toggle(symptom.id)}>
                                    <span className="nt-acc-titles">
                                        <span className="nt-acc-title" dir="rtl" lang="ar"><Bidi text={symptom.ar} /></span>
                                        <span className="nt-acc-ar" dir="ltr">{symptom.title}</span>
                                    </span>
                                    <span className="nt-acc-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                                </button>
                                {isOpen ? (
                                    <div className="nt-acc-body">
                                        <ol className="nt-steps">
                                            {symptom.steps.map((step, index) => (
                                                <li key={index} className="nt-step">
                                                    <span className="nt-step-n" aria-hidden="true">{index + 1}</span>
                                                    <div className="nt-step-body">
                                                        <p className="nt-step-title" dir="rtl" lang="ar"><Bidi text={step.ar} /></p>
                                                        {(step.commands || []).map((command) => (
                                                            <div key={command.text} className="nt-cmd-block">
                                                                <div className="nt-cmd-head">
                                                                    <p className="nt-cmd-os">{command.os}</p>
                                                                    <CopyButton text={command.text} label={command.os} />
                                                                </div>
                                                                <div className="nt-cmd"><code className="nt-cmd-text" dir="ltr">{command.text}</code></div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                ) : null}
                            </div>
                        );
                    })}
                </div>
            </Group>
        </div>
    );
}
