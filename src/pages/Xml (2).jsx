import { useEffect, useState } from 'react';
import { ar, arCount, CopyButton, ErrorBox, Group, IdleHint, PageHead, RowActions } from '../ui.jsx';
import { useStoredForm } from '../lib/persist.js';

const SAMPLE = '<config><host>r1</host><interfaces><intf>Gi0/1</intf></interfaces></config>';

// One pass over the text that keeps every character of it: the parser only
// decides what is a tag, what is text and whether the tags close in the right
// order. Nothing inside a tag or between tags is rewritten.
function parseXml(source) {
    const root = { type: 'root', name: '', attrs: '', children: [] };
    const stack = [root];
    let i = 0;
    let elements = 0;
    let maxDepth = 0;
    let roots = 0;
    const fail = (message) => ({ ok: false, error: message });
    const top = () => stack[stack.length - 1];

    while (i < source.length) {
        const lt = source.indexOf('<', i);
        if (lt === -1) {
            const text = source.slice(i);
            if (stack.length === 1 && text.trim()) return fail('في نص برّه أي element: "' + text.trim().slice(0, 30) + '"');
            top().children.push({ type: 'text', text: text });
            break;
        }
        if (lt > i) {
            const text = source.slice(i, lt);
            if (stack.length === 1 && text.trim()) return fail('في نص برّه أي element: "' + text.trim().slice(0, 30) + '"');
            top().children.push({ type: 'text', text: text });
            i = lt;
        }
        if (source.startsWith('<!--', i)) {
            const end = source.indexOf('-->', i + 4);
            if (end === -1) return fail('تعليق مفتوح ومش مقفول: ناقصه علامة القفل في الآخر');
            top().children.push({ type: 'raw', text: source.slice(i, end + 3) });
            i = end + 3;
            continue;
        }
        if (source.startsWith('<![CDATA[', i)) {
            const end = source.indexOf(']]>', i + 9);
            if (end === -1) return fail('CDATA مفتوح ومش مقفول');
            top().children.push({ type: 'text', text: source.slice(i, end + 3) });
            i = end + 3;
            continue;
        }
        if (source.startsWith('<?', i)) {
            const end = source.indexOf('?>', i + 2);
            if (end === -1) return fail('تعليمة معالجة مفتوحة ومش مقفولة');
            top().children.push({ type: 'raw', text: source.slice(i, end + 2) });
            i = end + 2;
            continue;
        }
        if (source.startsWith('<!', i)) {
            const end = source.indexOf('>', i + 2);
            if (end === -1) return fail('تعليمة <! مفتوحة ومش مقفولة');
            top().children.push({ type: 'raw', text: source.slice(i, end + 1) });
            i = end + 1;
            continue;
        }
        if (source.startsWith('</', i)) {
            const close = /^<\/\s*([^\s>]+)\s*>/.exec(source.slice(i));
            if (!close) return fail('قفل tag مكتوب غلط: ' + source.slice(i, i + 20));
            const name = close[1];
            if (stack.length === 1) return fail('القفل </' + name + '> مش ليه فتح قبل كده.');
            if (top().name !== name) return fail('القفل </' + name + '> مش مطابق للمفتوح <' + top().name + '>.');
            stack.pop();
            i += close[0].length;
            continue;
        }
        const open = /^<([^\s/>!?]+)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/.exec(source.slice(i));
        if (!open) return fail('tag مش مقفول بـ> أو فيه علامة غلط: ' + source.slice(i, i + 24));
        const name = open[1];
        const attrs = open[2] || '';
        const selfClose = open[3] === '/';
        if (stack.length === 1) {
            roots += 1;
            if (roots > 1) return fail('في أكتر من element في الأول. XML لازم يكون له element واحد بس.');
        }
        const node = { type: 'element', name: name, attrs: attrs, selfClose: selfClose, children: [] };
        top().children.push(node);
        elements += 1;
        if (!selfClose) {
            stack.push(node);
            maxDepth = Math.max(maxDepth, stack.length - 1);
        }
        i += open[0].length;
    }

    if (stack.length > 1) {
        const open = stack.slice(1).map((node) => '<' + node.name + '>').join('، ');
        return fail('فيه tag مفتوح ومش مقفول: ' + open);
    }
    if (!roots) return fail('مفيش أي element في النص.');
    return { ok: true, root: root, elements: elements, maxDepth: maxDepth };
}

function openTag(node) {
    return '<' + node.name + node.attrs + (node.selfClose ? '/>' : '>');
}

// Text next to an element keeps the line on one piece, so a formatter never
// moves a space into or out of the text.
function hasText(node) {
    return node.children.some((child) => child.type === 'text' && child.text.trim() !== '');
}

function inline(node) {
    if (node.selfClose) return openTag(node);
    if (!node.children.length) return '<' + node.name + node.attrs + '></' + node.name + '>';
    const inner = node.children.map((child) => (child.type === 'element' ? inline(child) : child.text)).join('');
    return '<' + node.name + node.attrs + '>' + inner + '</' + node.name + '>';
}

function formatElement(node, depth) {
    const pad = '  '.repeat(depth);
    if (node.selfClose) return [pad + openTag(node)];
    if (!node.children.length) return [pad + '<' + node.name + node.attrs + '></' + node.name + '>'];
    if (hasText(node)) return [pad + inline(node)];
    const lines = [pad + openTag(node)];
    node.children.forEach((child) => {
        if (child.type === 'text') return;
        if (child.type === 'raw') {
            lines.push('  '.repeat(depth + 1) + child.text);
            return;
        }
        formatElement(child, depth + 1).forEach((line) => lines.push(line));
    });
    lines.push(pad + '</' + node.name + '>');
    return lines;
}

function formatXml(source) {
    const parsed = parseXml(source);
    if (!parsed.ok) return parsed;
    const lines = [];
    parsed.root.children.forEach((child) => {
        if (child.type === 'text') return;
        if (child.type === 'raw') {
            lines.push(child.text);
            return;
        }
        formatElement(child, 0).forEach((line) => lines.push(line));
    });
    return { ok: true, body: lines.join('\n'), lines: lines.length, elements: parsed.elements, maxDepth: parsed.maxDepth };
}

export default function Xml() {
    useEffect(() => {
        document.title = 'تنسيق XML — Network toolkit';
    }, []);

    const [form, set] = useStoredForm('xml', { text: '' });
    const text = form.text;
    const setText = set.text;
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    function run(source) {
        setError('');
        setInfo('');
        const trimmed = source.trim();
        if (!trimmed) {
            setOutput('');
            return;
        }
        const result = formatXml(trimmed);
        if (!result.ok) {
            setOutput('');
            setError(result.error);
            return;
        }
        setOutput(result.body);
        setInfo('اتنسّق · ' + arCount(result.elements, { one: 'عنصر واحد', two: 'عنصرين', few: 'عناصر', many: 'عنصراً' }) + ' · أقصى عمق ' + ar(result.maxDepth) + ' · الـtags متوازنة ومقفولة صح');
    }

    useEffect(() => { run(text); }, []);

    return (
        <div className="nt-page">
            <PageHead rtl title="تنسيق XML" fact="XML ملخبط وعايز تشوفه مرتّب أو تعرف فيه tag ناقص فين" />

            <Group rtl label="الإدخال" heading="الصق XML">
                <textarea
                    className="nt-input nt-area"
                    placeholder="<config><host>router</host></config>"
                    rows={8}
                    dir="ltr"
                    spellCheck="false"
                    value={text}
                    onChange={(event) => { setText(event.target.value); run(event.target.value); }}
                />
                <RowActions>
                    <button type="button" className="nt-btn is-primary" onClick={() => run(text)}>رتّب</button>
                    <button type="button" className="nt-btn" onClick={() => { setText(''); setOutput(''); setError(''); setInfo(''); }}>امسح</button>
                </RowActions>
                {!form.text.trim() ? <IdleHint>الصق XML هنا، وتشوفه مرتب، ولو فيه tag مش مقفول بيقولك.</IdleHint> : null}
                {error ? <ErrorBox error={error} hint="اتأكد إن كل tag مفتوح ليه قفل بنفس الاسم، وبالترتيب الصح." /> : null}
                {info ? <p className="nt-card-use">{info}</p> : null}
            </Group>

            <Group rtl label="الناتج" heading="النتيجة">
                <div className="nt-card">
                    <div className="nt-card-top">
                        <p className="nt-card-label" dir="rtl" lang="ar">الناتج</p>
                        <CopyButton text={output} label="XML" />
                    </div>
                    <pre className="nt-code" dir="ltr">{output}</pre>
                </div>
            </Group>
        </div>
    );
}
