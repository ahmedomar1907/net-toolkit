import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { TOOLS } from './sections.js';
import { readTool } from './lib/persist.js';
import { copyText } from './ui.jsx';

// One link that carries what the person typed, so a colleague opens the same
// result instead of retyping it.
// Only tools whose saved state is a result a colleague would want to open.
// A generator (password), a lookup (ports, errors) or a list of links has
// nothing to hand over, so the button stays off those pages.
const SHAREABLE = new Set([
    'subnet', 'vlsm', 'dhcp', 'binary', 'base', 'units', 'transfer',
    'json', 'xml', 'hash', 'url', 'time', 'mac', 'wifi', 'troubleshooting',
]);

export default function ShareButton() {
    const location = useLocation();
    const key = location.pathname.replace(/^\//, '');
    const tool = TOOLS[key];
    // A page showing an error, or nothing at all, has no result to hand over.
    const [blocked, setBlocked] = useState(false);
    useEffect(() => {
        const check = () => setBlocked(Boolean(document.querySelector('.nt-error, .nt-empty')));
        check();
        const observer = new MutationObserver(check);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [key]);
    if (!tool || !SHAREABLE.has(key) || blocked) return null;

    function onClick() {
        const saved = readTool(key) || {};
        const params = new URLSearchParams();
        Object.keys(saved).forEach((name) => {
            const value = saved[name];
            if (value === '' || value == null) return;
            params.set(name, String(value));
        });
        const query = params.toString();
        const url = window.location.origin + window.location.pathname + '#/' + key + (query ? '?' + query : '');
        copyText(url, 'اللينك اتنسخ');
    }

    return (
        <button type="button" className="nt-share" onClick={onClick} aria-label="شارك النتيجة" title="شارك النتيجة">
            <span aria-hidden="true">↗</span>
        </button>
    );
}
