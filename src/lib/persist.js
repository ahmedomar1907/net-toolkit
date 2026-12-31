// What a person typed into a tool stays on their own device, so the tool opens
// the way they left it. Nothing here ever leaves the browser.
import { useCallback, useEffect, useMemo, useState } from 'react';

const PREFIX = 'network-toolkit-inputs-v1:';
// The tools used to open with example values already typed into the boxes. They
// open empty now, with the example as a faint placeholder, so the saved forms
// from before that change are dropped once: otherwise the old example values
// stay in the boxes of anyone who visited before.
const EMPTIED = 'network-toolkit-emptied-v2';

function dropOldExampleValues() {
    const box = store();
    if (!box) return;
    try {
        if (box.getItem(EMPTIED)) return;
        Object.keys(box)
            .filter((key) => key.indexOf(PREFIX) === 0)
            .forEach((key) => box.removeItem(key));
        box.setItem(EMPTIED, '1');
    } catch (error) {
        /* storage blocked: nothing saved to clean. */
    }
}

function store() {
    try {
        return window.localStorage;
    } catch (error) {
        return null;
    }
}

export function readTool(id) {
    dropOldExampleValues();
    const box = store();
    if (!box) return null;
    try {
        const raw = box.getItem(PREFIX + id);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (error) {
        return null;
    }
}

export function writeTool(id, value) {
    const box = store();
    if (!box) return;
    try {
        box.setItem(PREFIX + id, JSON.stringify(value));
    } catch (error) {
        /* full or blocked storage: the tool still works, it just forgets. */
    }
}

export function clearTool(id) {
    const box = store();
    if (!box) return;
    try {
        box.removeItem(PREFIX + id);
    } catch (error) {
        /* nothing to do */
    }
}

// One saved form per tool. `set` has one setter for every field in defaults and
// takes a value or an updater, like useState. `reset` puts the tool back the
// way it opened the first time and wipes what it saved.
// Values in the address win over the saved ones, so a shared link opens on the
// result its sender was looking at.
function coerce(fallback, raw) {
    if (typeof fallback === 'boolean') return raw === 'true' || raw === '1';
    if (typeof fallback === 'number') {
        const value = Number(raw);
        return Number.isFinite(value) ? value : fallback;
    }
    return raw;
}

function fromAddress(defaults) {
    const out = {};
    try {
        const search = window.location.hash.split('?')[1] || '';
        const params = new URLSearchParams(search);
        Object.keys(defaults).forEach((key) => {
            if (params.has(key)) out[key] = coerce(defaults[key], params.get(key));
        });
    } catch (error) {
        return out;
    }
    return out;
}

export function useStoredForm(id, defaults) {
    const [form, setForm] = useState(() => {
        const saved = readTool(id);
        const fromLink = fromAddress(defaults);
        return { ...defaults, ...(saved || {}), ...fromLink };
    });

    useEffect(() => {
        const timer = setTimeout(() => writeTool(id, form), 200);
        return () => clearTimeout(timer);
    }, [id, form]);

    const set = useMemo(() => {
        const setters = {};
        Object.keys(defaults).forEach((key) => {
            setters[key] = (value) => setForm((prev) => ({
                ...prev,
                [key]: typeof value === 'function' ? value(prev[key]) : value,
            }));
        });
        return setters;
    }, [id]);

    const reset = useCallback(() => {
        clearTool(id);
        setForm({ ...defaults });
    }, [id]);

    return [form, set, reset];
}
