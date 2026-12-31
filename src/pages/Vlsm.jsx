import { useEffect, useMemo, useState } from 'react';
import { planVlsm } from '../lib/vlsm.js';
import { Card, ClearInputs, ErrorBox, Field, Group, IdleHint, PageHead, Pairs, PrintButton, ResultTable } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';
import Bidi from '../bidi.jsx';

const VLSM_DEFAULTS = {
    base: '',
    needs: [
        { id: 1, value: '' },
        { id: 2, value: '' },
        { id: 3, value: '' },
        { id: 4, value: '' },
    ],
    nextId: 5,
};

export default function Vlsm() {
    useEffect(() => {
        document.title = 'تقسيم VLSM — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('vlsm', VLSM_DEFAULTS);
    const base = form.base;
    const needs = form.needs;
    const nextId = form.nextId;
    const idle = !base.trim() && needs.every((need) => !String(need.value).trim());
    const setBase = set.base;
    const setNeeds = set.needs;
    const setNextId = set.nextId;

    const result = useMemo(() => planVlsm(base, needs.map((need) => need.value)), [base, needs]);

    function setNeed(id, value) {
        setNeeds((current) => current.map((need) => (need.id === id ? { ...need, value } : need)));
    }

    function removeNeed(id) {
        setNeeds((current) => (current.length === 1 ? current : current.filter((need) => need.id !== id)));
    }

    function addNeed() {
        setNeeds((current) => current.concat([{ id: nextId, value: '' }]));
        setNextId(nextId + 1);
    }

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="تقسيم VLSM"
               
                fact="عندك شبكة كبيرة وعايز تقسّمها أقسام بأحجام مختلفة من غير ما عناوين تتضيع"
            />
            <p className="nt-use-line" dir="rtl" lang="ar"><Bidi text="استخدمها لما الأقسام بأحجام مختلفة (مبيعات ٥٠، إدارة ١٠). لو محتاج تحسب شبكة واحدة بس، حاسبة subnet أسرع." /></p>

            <Group rtl label="الخطوة ١" heading="الشبكة الأساسية">
                <Field
                    label="الشبكة الأساسية (CIDR)"
                    value={base}
                    placeholder="192.168.1.0/24"
                    hint="لازم يكون عنوان الشبكة نفسه، مش عنوان جهاز. مثال: 192.168.1.0/24"
                    onChange={setBase}
                />
            </Group>

            <Group rtl label="الخطوة ٢" heading="احتياج كل قسم">
                <div className="nt-needs">
                    {needs.map((need, index) => (
                        <div key={need.id} className="nt-need">
                            <Field
                                label={'أجهزة القسم ' + (index + 1)}
                                value={need.value}
                                placeholder="50"
                                inputMode="numeric"
                                onChange={(value) => setNeed(need.id, value)}
                            />
                            <button
                                type="button"
                                className="nt-remove"
                                aria-label={'شيل الاحتياج ' + (index + 1)}
                                disabled={needs.length === 1}
                                onClick={() => removeNeed(need.id)}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
                <button type="button" className="nt-add" onClick={addNeed}>+ ضيف احتياج</button>
                <ClearInputs onClear={resetForm} />
            </Group>

            {idle ? (
                <IdleHint>اكتب الشبكة الأساسية، وعدد الأجهزة اللي محتاجها كل قسم، والتقسيم بيظهر على طول.</IdleHint>
            ) : !result.ok ? (
                <ErrorBox
                    error={(result.errors || []).length > 1 ? (result.errors || []).map((row) => row.error).join(' — ') : result.error}
                    hint={result.field === 'base'
                        ? 'اكتب الشبكة الأساسية ومعاها prefix، زي 192.168.1.0/24'
                        : 'كل سطر لازم رقم أجهزة صحيح، وكل المطلوب لازم يدخل في الشبكة الأساسية.'}
                />
            ) : null}

            <Group rtl label="الخطوة ٣" heading="التقسيم">
                {result.ok ? (
                    <>
                        <div className="nt-cards">
                            {result.rows.map((row, index) => (
                                <div key={index} className="nt-card">
                                    <div className="nt-card-top">
                                        <p className="nt-card-label" dir="rtl" lang="ar">{'بلوك ' + (index + 1) + ' · محتاج ' + row.hosts + ' جهاز'}</p>
                                    </div>
                                    <p className="nt-card-value" dir="ltr">{row.cidr}</p>
                                    <ResultTable rows={[
                                        { label: 'الماسك', value: row.mask },
                                        { label: 'مدى العناوين', value: row.first + ' - ' + row.last },
                                        { label: 'الأجهزة المتاحة', value: String(row.usable) },
                                        { label: 'الفاضي في البلوك', value: String(row.free) },
                                    ]} />
                                    <p className="nt-card-ar" dir="rtl" lang="ar">
                                        {'بلوك /' + row.prefix + ' بياخد ' + row.blockSize + ' عنوان، منه ' + row.usable + ' للأجهزة وفاضل ' + row.free + '.'}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <Card
                            label="المساحة الفاضية"
                            value={result.summary.freeSize + ' addresses (' + result.summary.freeFirst + ' - ' + result.summary.freeLast + ')'}
                            ar="المساحة الفاضية بعد كل الكتل، تقدر تقسمها على احتياجات جاية."
                        />
                        <Card label="الشبكة الأساسية" value={result.summary.base} ar="الشبكة الأساسية اللي قسّمنا جواها." />
                    </>
                ) : null}
                {result.ok ? <PrintButton /> : null}
            </Group>
        </div>
    );
}
