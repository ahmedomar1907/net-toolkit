import { useEffect } from 'react';
import Bidi from '../bidi.jsx';
import { IPV6_BASICS, IPV6_NOTES, IPV6_RANGES } from '../data/data-ipv6.js';
import { Group, PageHead } from '../ui.jsx';

// A reference sheet, not a calculator: what an IPv6 address looks like and the
// ranges a support technician actually meets on a customer's network.
export default function Ipv6() {
    useEffect(() => {
        document.title = 'IPv6 — Network toolkit';
    }, []);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="IPv6"
                fact="عنوان طويل فيه نقطتين وأرقام هيكس ومش عارف تقراه، أو شبكة شغالة على IPv6 وعايز تعرف المدى والـprefix"
            />

            <Group rtl label="الأساس" heading="إزاي بتقرا عنوان IPv6">
                <div className="nt-what-points">
                    {IPV6_BASICS.map((item) => (
                        <div className="nt-what-point" key={item.title}>
                            <span className="nt-what-point-title" dir="rtl" lang="ar"><Bidi text={item.title} /></span>
                            <span className="nt-what-point-line" dir="rtl" lang="ar"><Bidi text={item.line} /></span>
                        </div>
                    ))}
                </div>
            </Group>

            <Group rtl label="المدى" heading="المدى اللي بتقابله">
                <div className="nt-table-wrap">
                    <table className="nt-ref-table" dir="rtl">
                        <thead>
                            <tr>
                                <th>المدى</th>
                                <th>النوع</th>
                                <th>بيتستخدم في إيه</th>
                            </tr>
                        </thead>
                        <tbody>
                            {IPV6_RANGES.map((row) => (
                                <tr key={row.range}>
                                    <td dir="ltr">{row.range}</td>
                                    <td><Bidi text={row.ar} /></td>
                                    <td><Bidi text={row.line} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Group>

            <Group rtl label="الشغل" heading="أربع حاجات بتفرق في التشخيص">
                <div className="nt-what-points">
                    {IPV6_NOTES.map((note) => (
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
