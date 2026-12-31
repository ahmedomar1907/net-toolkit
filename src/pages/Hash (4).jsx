import { useEffect, useState } from 'react';
import { ar, Card, ClearInputs, Group, IdleHint, Note, PageHead, RowActions } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const ALGOS = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];

async function hashAll(bytes) {
    const rows = [];
    for (const algo of ALGOS) {
        const digest = await crypto.subtle.digest(algo, bytes);
        const hex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
        rows.push({ algo: algo, hex: hex });
    }
    return rows;
}

function fileSize(bytes) {
    if (bytes < 1024) return ar(bytes) + ' بايت';
    if (bytes < 1024 * 1024) return ar(Math.round((bytes / 1024) * 10) / 10) + ' كيلوبايت';
    return ar(Math.round((bytes / (1024 * 1024)) * 10) / 10) + ' ميجابايت';
}

export default function Hash() {
    useEffect(() => {
        document.title = 'مولّد هاش — Network toolkit';
    }, []);

    const [form, set, resetForm] = useStoredForm('hash', { text: '' });
    const text = form.text;
    const setText = set.text;
    const [hashes, setHashes] = useState([]);
    const [file, setFile] = useState(null);
    const [fileHashes, setFileHashes] = useState([]);
    const [busy, setBusy] = useState(false);
    const [fileError, setFileError] = useState('');

    useEffect(() => {
        let live = true;
        async function run() {
            if (!text) {
                setHashes([]);
                return;
            }
            const rows = await hashAll(new TextEncoder().encode(text));
            if (live) setHashes(rows);
        }
        run();
        return () => { live = false; };
    }, [text]);

    async function onFile(event) {
        const picked = event.target.files && event.target.files[0];
        if (!picked) return;
        setFileError('');
        setBusy(true);
        try {
            const buffer = await picked.arrayBuffer();
            const rows = await hashAll(buffer);
            setFile({ name: picked.name, size: picked.size });
            setFileHashes(rows);
        } catch (error) {
            setFileError('مش قادر أقرا الملف ده. جرّب ملف تاني.');
        }
        setBusy(false);
        event.target.value = '';
    }

    function clearFile() {
        setFile(null);
        setFileHashes([]);
        setFileError('');
    }

    return (
        <div className="nt-page">
            <PageHead rtl title="مولّد هاش" fact="اتأكد إن الملف اللي نزلته سليم أو قارن هاش، الحساب على جهازك والملف مش بيتبعت" />

            <Group rtl label="الإدخال" heading="نص">
                <textarea className="nt-input nt-area" rows={4} dir="ltr" spellCheck="false" placeholder="اكتب النص اللي عايز بصمته" value={text} onChange={(event) => setText(event.target.value)} />
                {!text.trim() ? <IdleHint>اكتب النص اللي عايز بصمته، وتشوف SHA-1 و256 و384 و512 على طول.</IdleHint> : null}
                <div className="nt-cards">
                    {hashes.map((row) => (
                        <Card key={row.algo} label={row.algo} value={row.hex} ar={'بصمة النص بخوارزمية ' + row.algo + '.'} />
                    ))}
                </div>
                <ClearInputs onClear={resetForm} />
            </Group>

            <Group rtl label="الإدخال" heading="ملف">
                <RowActions>
                    <label className="nt-file-pick">
                        <span className="nt-btn is-primary">{busy ? 'بيتحسب…' : 'اختار ملف'}</span>
                        <input className="nt-file-input" type="file" onChange={onFile} />
                    </label>
                    {file ? <button type="button" className="nt-btn" onClick={clearFile}>امسح الملف</button> : null}
                </RowActions>
                {fileError ? <p className="nt-field-error" dir="rtl" lang="ar">{fileError}</p> : null}
                {file ? (
                    <p className="nt-card-use" dir="rtl" lang="ar">
                        {'الملف: ' + file.name + ' · الحجم ' + fileSize(file.size)}
                    </p>
                ) : (
                    <p className="nt-field-hint" dir="rtl" lang="ar">الملف بيتقرا على جهازك بس ومش بيتبعت لأي سيرفر.</p>
                )}
                {fileHashes.length ? (
                    <div className="nt-cards">
                        {fileHashes.map((row) => (
                            <Card key={row.algo} label={row.algo + ' للملف'} value={row.hex} ar={'بصمة الملف بخوارزمية ' + row.algo + '.'} />
                        ))}
                    </div>
                ) : null}
            </Group>

            <Note>هاش الملف بيتقارن بالهاش اللي ناشر الملف كاتبه. لو الاتنين نفس الحروف يبقى الملف وصل سليم، ولو حرف واحد مختلف يبقى الملف اتغير أو نزل ناقص.</Note>
        </div>
    );
}
