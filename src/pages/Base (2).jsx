import { useEffect, useState } from 'react';
import { Card, ClearInputs, ErrorBox, Field, Group, IdleHint, PageHead } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const BASES = [2, 8, 10, 16];
const NAMES = { 2: 'بيناري', 8: 'أوكتال', 10: 'عشري', 16: 'هيكس' };
const DIGITS = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9a-fA-F]+$/ };
// What is actually allowed, spelled out, so the error tells you what to type.
const ALLOWED = { 2: '0 و1', 8: '0 و1 و2 و3 و4 و5 و6 و7', 10: '0 إلى 9', 16: '0 إلى 9 وA وB وC وD وE وF' };
const IN_SET = { 2: /[01]/, 8: /[0-7]/, 10: /[0-9]/, 16: /[0-9a-fA-F]/ };

function firstBad(text, from) {
    for (const char of text) {
        if (!IN_SET[from].test(char)) return char;
    }
    return '';
}

export default function Base() {
    useEffect(() => {
        document.title = 'تحويل أساس — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('base', { value: '', from: 2 });
    const value = form.value;
    const from = form.from;
    const setValue = set.value;
    const setFrom = set.from;

    const text = value.trim();
    const valid = text !== '' && DIGITS[from].test(text);
    const number = valid ? parseInt(text, from) : 0;

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="تحويل أساس"
               
                fact="رقم بالبيناري أو الهيكس وعايز تشوفه في الأساسات التانية"
            />

            <Group rtl label="الإدخال" heading="اختار الأساس اللي بتكتب بيه">
                <div className="nt-chips">
                    {BASES.map((base) => (
                        <button key={base} type="button" className={'nt-chip' + (base === from ? ' is-on' : '')} aria-pressed={base === from ? 'true' : 'false'} onClick={() => setFrom(base)}>
                            {'أساس ' + base}
                        </button>
                    ))}
                </div>
                <Field label="الرقم" value={value} placeholder="11000000" hint="اكتب الرقم في الأساس المختار، والأساسات التانية بتظهر تحت." onChange={setValue} />
                <ClearInputs onClear={resetForm} />
            </Group>

            {!text ? (
                <IdleHint>اكتب رقم في الأساس اللي تحت، والأساسات التانية بتظهر على طول.</IdleHint>
            ) : !valid ? (
                <ErrorBox
                    error={'الحرف "' + firstBad(text, from) + '" مش موجود في الأساس ' + from + '.'}
                    hint={'في الأساس ' + from + ' المسموح: ' + ALLOWED[from] + '.'}
                />
            ) : (
                <div className="nt-cards">
                    {BASES.filter((base) => base !== from).map((base) => (
                        <Card key={base} label={NAMES[base] + ' (أساس ' + base + ')'} value={number.toString(base).toUpperCase()} ar={'نفس الرقم بالأساس ' + base + '.'} />
                    ))}
                    <Card label="البتات المطلوبة" value={number.toString(2).length + ' بت'} ar="أقل عدد بتات يمثل الرقم." />
                </div>
            )}
        </div>
    );
}
