import { useEffect } from 'react';
import Bidi from '../bidi.jsx';
import { CABLE_NOTES, PAIRS } from '../data/data-cabling.js';
import { Group, PageHead } from '../ui.jsx';

// The colour each wire is, so the page can draw what the crimper shows instead
// of only naming it. A white wire with a coloured stripe is drawn striped.
const WIRE = {
    'أخضر': { base: '#2f9e5f' },
    'أبيض/أخضر': { base: '#2f9e5f', stripe: true },
    'برتقالي': { base: '#e08a2e' },
    'أبيض/برتقالي': { base: '#e08a2e', stripe: true },
    'أزرق': { base: '#2f6fd0' },
    'أبيض/أزرق': { base: '#2f6fd0', stripe: true },
    'بني': { base: '#8a5a2b' },
    'أبيض/بني': { base: '#8a5a2b', stripe: true },
};

function WireRow({ label, field }) {
    return (
        <div className="nt-wire-row">
            <p className="nt-wire-label" dir="ltr">{label}</p>
            <div className="nt-wires" dir="rtl">
                {PAIRS.map((row) => {
                    const name = row[field];
                    const wire = WIRE[name] || { base: '#666' };
                    const style = wire.stripe
                        ? { backgroundImage: 'repeating-linear-gradient(135deg, #f4f6fa 0 5px, ' + wire.base + ' 5px 10px)' }
                        : { background: wire.base };
                    return (
                        <div className="nt-wire" key={row.pin}>
                            <span className="nt-wire-chip" style={style} aria-hidden="true" />
                            <span className="nt-wire-pin" dir="ltr">{row.pin}</span>
                            <span className="nt-wire-name" dir="rtl" lang="ar"><Bidi text={name} /></span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// Two standards, eight pins, printed the way the crimper shows them.
export default function Cabling() {
    useEffect(() => {
        document.title = 'ترتيب أسلاك الكابل — Network toolkit';
    }, []);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="ترتيب أسلاك الكابل"
                fact="ترتيب الثمان أسلاك في كابل الشبكة على T568A وT568B، وإمتى تحتاج كابل معكوس"
            />

            <Group rtl label="الرسم" heading="الأسلاك بالألوان">
                <div className="nt-wire-board">
                    <WireRow label="T568B" field="b" />
                    <WireRow label="T568A" field="a" />
                </div>
                <p className="nt-note-line" dir="rtl" lang="ar">
                    السن ١ على اليمين في الرسم، زي ما بتبص على السوكت والشبكة قدامك. السلك الأبيض اللي عليه خط ملوّن هو نصف الزوج، والتاني بنفس اللون سادة.
                </p>
            </Group>

            <Group rtl label="الترتيب" heading="الثمان أسلاك">
                <div className="nt-table-wrap">
                    <table className="nt-ref-table" dir="rtl">
                        <thead>
                            <tr>
                                <th>السن</th>
                                <th>T568B</th>
                                <th>T568A</th>
                                <th>الزوج</th>
                            </tr>
                        </thead>
                        <tbody>
                            {PAIRS.map((row) => (
                                <tr key={row.pin}>
                                    <td dir="ltr">{row.pin}</td>
                                    <td><Bidi text={row.b} /></td>
                                    <td><Bidi text={row.a} /></td>
                                    <td dir="ltr">{row.pair}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="nt-note-line" dir="rtl" lang="ar">
                    ١٠٠ ميجا بتستخدم ٤ أسنان بس: ١ و٢ و٣ و٦. الجيجا بتستخدم الأربع أزواج كلها (١-٢ و٣-٦ و٤-٥ و٧-٨)، عشان كده كابل ناقص زوج بيمشي ١٠٠ وبيسقط على جيجا.
                </p>
            </Group>

            <Group rtl label="الاستخدام" heading="أنهي كابل في أنهي حالة">
                <div className="nt-what-points">
                    {CABLE_NOTES.map((note) => (
                        <div className="nt-what-point" key={note.title}>
                            <span className="nt-what-point-title" dir="rtl" lang="ar"><Bidi text={note.title} /></span>
                            <span className="nt-what-point-line" dir="rtl" lang="ar"><Bidi text={note.line} /></span>
                        </div>
                    ))}
                </div>
            </Group>

            <Group rtl label="تنبيه" heading="لو الكابل مش شغال">
                <div className="nt-note">
                    <p className="nt-note-title" dir="rtl" lang="ar">أشهر غلطة</p>
                    <p className="nt-note-ar" dir="rtl" lang="ar">
                        السن اللي مش متعقص كويس، أو الأزواج اللي مفتوحة لمسافة طويلة قبل الكونيكتور. الكابل بيفضل شغال على ١٠٠ ميجا وبيسقط على جيجا، وده اللي بيخلي الناس تقول «الكابل بايظ» وهو مجهّز غلط.
                    </p>
                </div>
            </Group>
        </div>
    );
}
