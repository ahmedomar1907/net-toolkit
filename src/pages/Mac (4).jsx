import { useEffect, useMemo } from 'react';
import { OUI } from '../data/data-oui.js';
import Bidi from '../bidi.jsx';
import { ar, Card, ClearInputs, Empty, Field, Group, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

// The first 24 bits of a MAC address are the vendor's, assigned by the IEEE.
// The last 24 are the device's own. That is the whole lookup.
const BY_PREFIX = OUI.reduce((map, row) => {
    map[row[0]] = row[1];
    return map;
}, {});

export function cleanMac(text) {
    return String(text || '').toUpperCase().replace(/[^0-9A-F]/g, '');
}

const VENDORS = Array.from(new Set(OUI.map((row) => row[1])));
const vendorCount = VENDORS.length;
const vendors = VENDORS;

export default function Mac() {
    useEffect(() => {
        document.title = 'بحث MAC — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('mac', { mac: '' });
    const digits = cleanMac(form.mac);

    const found = useMemo(() => {
        if (digits.length < 6) return null;
        const prefix = digits.slice(0, 6);
        return { prefix, vendor: BY_PREFIX[prefix] || null, device: digits.slice(6, 12) };
    }, [digits]);

    const second = digits.length >= 2 ? parseInt(digits[1], 16) : null;
    const locallyAdministered = second !== null && (second & 2) !== 0;
    const multicast = second !== null && (second & 1) !== 0;

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="بحث MAC"
                fact="اكتب عنوان MAC كامل أو أول ٦ خانات بس، وتطلعلك الشركة المصنعة للجهاز"
            />

            <Group rtl label="الخطوة ١" heading="اكتب العنوان">
                <Field
                    label="عنوان MAC أو أول ٦ خانات"
                    value={form.mac}
                    placeholder="B4:DF:91:12:34:56"
                    hint="الشكل مش مهم: بنقطتين أو بشرطة أو من غير فواصل — بيتحوّل لوحده."
                    onChange={set.mac}
                />
                <div className="nt-row-actions">
                    <button
                        type="button"
                        className="nt-chip"
                        onClick={() => set.mac('B4:DF:91:12:34:56')}
                    >جرّب مثال</button>
                    <button
                        type="button"
                        className="nt-chip"
                        onClick={() => set.mac('00:00:0C:11:22:33')}
                    >مثال Cisco قديم</button>
                </div>
                <ClearInputs onClear={resetForm} />
            </Group>

            {digits.length > 0 && digits.length < 6 ? (
                <Group rtl label="الخطوة ٢" heading="النتيجة">
                    <Empty>اكتب ٦ خانات على الأقل (٣ بايت) عشان أعرف الشركة.</Empty>
                </Group>
            ) : null}

            {found ? (
                <Group rtl label="الخطوة ٢" heading="النتيجة">
                    <Card
                        label="الشركة المصنعة"
                        value={found.vendor || 'مش موجودة في القاعدة'}
                        copy={false}
                        use={found.vendor
                            ? 'البادئة ' + found.prefix + ' مسجّلة باسم الشركة دي في سجل IEEE.'
                            : 'البادئة ' + found.prefix + ' مش من ضمن أشهر الشركات اللي في القاعدة.'}
                    />
                    <Card label="بادئة الشركة (OUI)" value={found.prefix} />
                    {found.device ? <Card label="جزء الجهاز" value={found.device} use="٢٤ بت بتتغير مع كل جهاز، مش بتاعة الشركة." /> : null}
                    {!found.vendor ? (
                        <p className="nt-note-line" dir="rtl" lang="ar">
                            القاعدة فيها أشهر الشركات بس. للبحث الكامل استخدم سجل IEEE الرسمي، ولينكه في صفحة «روابط مهمة».
                        </p>
                    ) : null}
                    <div className="nt-note">
                        <p className="nt-note-title" dir="rtl" lang="ar">قراءة العنوان</p>
                        <p className="nt-note-ar" dir="rtl" lang="ar">
                            <Bidi text={'أول ٢٤ بت (' + found.prefix + ') للشركة، وآخر ٢٤ بت للجهاز نفسه. البت التاني في أول بايت لو = 1 يبقى العنوان محلي (locally administered) — ده اللي بيحصل لما الموبايل بيعمل MAC عشوائي للواي فاي.'} />
                        </p>
                        {locallyAdministered ? (
                            <p className="nt-note-ar" dir="rtl" lang="ar">العنوان ده محلي أو عشوائي، فمش هتلاقي له شركة — ده طبيعي في الموبايلات واللابتوبات الحديثة.</p>
                        ) : null}
                        {multicast ? (
                            <p className="nt-note-ar" dir="rtl" lang="ar">العنوان ده multicast، يعني مش جهاز واحد — بيتبعت لمجموعة.</p>
                        ) : null}
                    </div>
                </Group>
            ) : null}

            <Group rtl label="مرجع" heading={'الشركات في القاعدة: ' + ar(vendorCount) + ' شركة، ' + ar(OUI.length) + ' بادئة'}>
                <div className="nt-badges">
                    {vendors.slice(0, 60).map((vendor) => (
                        <span key={vendor} className="nt-badge" dir="rtl" lang="ar"><Bidi text={vendor} /></span>
                    ))}
                </div>
                <p className="nt-note-ar" dir="rtl" lang="ar">{'بنعرض ' + ar(60) + ' من ' + ar(vendorCount) + ' هنا، والبحث فوق بيغطي القاعدة كلها.'}</p>
            </Group>
        </div>
    );
}
