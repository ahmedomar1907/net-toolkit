import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './style.css';

// The app routes on the hash. Someone who types a path by hand (or follows an
// old link) has no hash, so hand the path to the router: a wrong address then
// lands on the 404 page instead of quietly showing the home page.
(function routeBarePath() {
    const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
    let path = window.location.pathname;
    if (base && path.indexOf(base) === 0) path = path.slice(base.length);
    path = path.replace(/^\/+/, '');
    if (window.location.hash || !path || path === 'index.html' || path === '404.html') return;
    window.history.replaceState(null, '', (base || '') + '/#/' + path);
})();

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <HashRouter>
            <App />
        </HashRouter>
    </React.StrictMode>,
);

// Offline: the service worker keeps the app and its assets on the device.
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {
            /* offline caching is a bonus: the site works without it */
        });
    });
}
// build 1798727254
