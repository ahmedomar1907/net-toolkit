import { useEffect } from 'react';
import Bidi from '../bidi.jsx';
import { BANDS_5, CH_24, WIFI_NOTES } from '../data/data-wifi.js';
import { Group, PageHead } from '../ui.jsx';

// Which channel sits where, and which ones can be used side by side.
export default function Wifi() {
    useEffect(() => {
        document.title = 'قنوات الواي فاي — Network toolkit';
    }, []);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="قنوات الواي فاي"
                fact="قنوات ٢.٤ و٥ جيجاهرتز وأرقامها وتداخلها، عشان تختار قناة الراوتر صح"
            />

            <Group rtl label="٢.٤ جيجاهرتز" heading="القنوات من ١ لـ ١٣">
                <div className="nt-table-wrap">
                    <table className="nt-ref-table" dir="rtl">
                        <thead>
                            <tr>
                                <th>القناة</th>
                                <th>التردد (MHz)</th>
                                <th>مجموعة التداخل</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CH_24.map((row) => (
                                <tr key={row.ch}>
                                    <td dir="ltr">{row.ch}</td>
                                    <td dir="ltr">{row.mhz}</td>
                                    <td>{row.group}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="nt-note-line" dir="rtl" lang="ar">
                    كل قناة عرضها ٢٠ ميجا والمسافة بينها ٥ ميجا، فالقنوات اللي في نفس المجموعة بتداخل بعضها. اختار من مجموعات مختلفة.
                </p>
            </Group>

            <Group rtl label="٥ جيجاهرتز" heading="النطاقات">
                <div className="nt-cv-list">
                    {BANDS_5.map((band) => (
                        <article className="nt-cv-item" key={band.name}>
                            <p className="nt-cv-role" dir="ltr">{band.name}</p>
                            <p className="nt-cv-org" dir="ltr">{band.channels}</p>
                            <p className="nt-cv-line" dir="rtl" lang="ar"><Bidi text={band.note} /></p>
                        </article>
                    ))}
                </div>
                <p className="nt-note-line" dir="rtl" lang="ar">
                    رقم القناة في 5GHz = (التردد − 5000) ÷ 5. يعني 5180 ميجا = قناة 36.
                </p>
            </Group>

            <Group rtl label="الشغل اليومي" heading="إمتى تختار أنهي قناة">
                <div className="nt-what-points">
                    {WIFI_NOTES.map((note) => (
                        <div className="nt-what-point" key={note.title}>
                            <span className="nt-what-point-title" dir="rtl" lang="ar"><Bidi text={note.title} /></span>
                            <span className="nt-what-point-line" dir="rtl" lang="ar"><Bidi text={note.line} /></span>
                        </div>
                    ))}
                </div>
            </Group>
        </div>
    );
}
