// Favourite tools and the last few opened stay on the device, like the
// checklists and the tool inputs: no account, nothing leaves the browser.
import { useEffect, useState } from 'react';

const FAV_KEY = 'network-toolkit-favorites-v1';
const RECENT_KEY = 'network-toolkit-recent-v1';
const RECENT_MAX = 6;
const listeners = new Set();

function read(key, fallback) {
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : fallback;
    } catch (error) {
        return fallback;
    }
}

function write(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        /* storage blocked: the page still works, it just forgets */
    }
}

function emit() {
    listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function readFavorites() {
    return read(FAV_KEY, []);
}

export function isFavorite(route) {
    return readFavorites().indexOf(route) >= 0;
}

export function toggleFavorite(route) {
    const current = readFavorites();
    const next = current.indexOf(route) >= 0 ? current.filter((item) => item !== route) : current.concat([route]);
    write(FAV_KEY, next);
    emit();
    return next.indexOf(route) >= 0;
}

export function readRecent() {
    return read(RECENT_KEY, []).filter((row) => row && row.route);
}

export function pushRecent(route) {
    const current = readRecent().filter((row) => row.route !== route);
    const next = [{ route, at: Date.now() }].concat(current).slice(0, RECENT_MAX);
    write(RECENT_KEY, next);
    emit();
}

export function useStoreValue(reader) {
    const [value, setValue] = useState(reader);
    useEffect(() => subscribe(() => setValue(reader())), []);
    return value;
}
