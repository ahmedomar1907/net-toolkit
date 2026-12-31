// Inline SVG marks for the tool cards and the hero illustration.

const box = (children) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    children +
    '</svg>';

export const ICONS = {
    subnet: box('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="8" height="7" rx="2"/><rect x="13" y="13" width="8" height="7" rx="2"/><path d="M12 11v2"/>'),
    vlsm: box('<path d="M4 6h6v5H4zM14 6h6v5h-6zM4 15h4v4H4zM12 15h8v4h-8z"/>'),
    binary: box('<path d="M8 4v16M16 4v16M4 9h16M4 15h16"/>'),
    ports: box('<path d="M9 3v6M15 3v6M7 9h10v4a5 5 0 0 1-5 5 5 5 0 0 1-5-5z"/><path d="M12 18v3"/>'),
    wrench: box('<path d="M14.5 5.5a4 4 0 0 0 5 5L20 10a6 6 0 0 1-7.5 7.5L6 24 3 21l6.5-6.5A6 6 0 0 1 17 7z"/>'),
    alert: box('<path d="M12 4 3 20h18z"/><path d="M12 10v4M12 17h.01"/>'),
    list: box('<path d="M4 6h16M4 12h16M4 18h10"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>'),
    key: box('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M15.5 12v2"/>'),
    clock: box('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'),
    units: box('<path d="M4 8h10M4 16h16"/><path d="M17 5l3 3-3 3M13 13l3 3-3 3"/>'),
    quiz: box('<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h3"/>'),
    braces: box('<path d="M8 4H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/>'),
    code: box('<path d="M9 8 5 12l4 4M15 8l4 4-4 4"/>'),
    hash: box('<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>'),
    link: box('<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>'),
    swap: box('<path d="M4 8h13l-3-3M20 16H7l3 3"/>'),
    dhcp: box('<rect x="3" y="3" width="18" height="7" rx="2"/><path d="M7 6.5h.01M11 6.5h4"/><path d="M12 10v3"/><path d="M9 11l3 3 3-3"/><rect x="7" y="17" width="10" height="4" rx="1.5"/>'),
    base: box('<path d="M4 7h5M6.5 5v4M14 5h4v4h-4z"/><path d="M4 18h5M14 16h4v4h-4z"/>'),
    xml: box('<path d="M8 8 4 12l4 4M16 8l4 4-4 4"/><path d="M13 6l-2 12"/>'),
    terminal: box('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 16h4"/>'),
    checks: box('<path d="M4 7l2 2 3-4M12 8h8"/><path d="M4 17l2 2 3-4M12 18h8"/>'),
    book: box('<path d="M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5z"/><path d="M19 4h-4a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h4z"/>'),
    mac: box('<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="7" y="9" width="10" height="6" rx="1"/><path d="M7 12h.01M17 12h.01M10 19v2M14 19v2"/>'),
    cable: box('<path d="M3 12h4a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1a2 2 0 0 1 2-2h4"/><rect x="2" y="9" width="3" height="6" rx="1"/><rect x="19" y="9" width="3" height="6" rx="1"/>'),
    wifi: box('<path d="M4 9a13 13 0 0 1 16 0M7 12.5a8.5 8.5 0 0 1 10 0M10 16a4 4 0 0 1 4 0"/><circle cx="12" cy="19" r="1.2"/>'),
    globe: box('<circle cx="12" cy="12" r="8"/><path d="M4 12h16"/><path d="M12 4c3.2 3.4 3.2 12.6 0 16M12 4c-3.2 3.4-3.2 12.6 0 16"/>'),
    'sec-tools': box('<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8"/><path d="M3 13h18"/>'),
    'sec-training': box('<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3v-3.5"/>'),
    'sec-reference': box('<path d="M5 4h4v16H5zM11 4h4v16h-4z"/><path d="M17 6l3 13"/>'),
    home: box('<path d="M4 11 12 4l8 7v9H4z"/>'),
};

export function icon(name) {
    const holder = document.createElement('span');
    holder.className = 'nt-tool-icon';
    holder.innerHTML = ICONS[name] || ICONS.home;
    return holder;
}

// The hero graphic: a small network that pulses along its links.
export function topology() {
    const holder = document.createElement('div');
    holder.className = 'nt-hero-art';
    holder.innerHTML = `
<svg viewBox="0 0 420 200" role="img" aria-label="A small network: a router, a switch and three devices">
  <defs>
    <linearGradient id="nt-glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6fc2ad" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#9aa0e0" stop-opacity="0.15"/>
    </linearGradient>
  </defs>
  <circle cx="210" cy="100" r="86" fill="url(#nt-glow)" opacity="0.35"/>
  <g class="nt-links" stroke="var(--nt-teal)" stroke-width="1.5" stroke-opacity="0.5" fill="none">
    <path d="M210 62 L120 40"/><path d="M210 62 L300 40"/>
    <path d="M210 62 L210 118"/>
    <path d="M210 118 L120 160"/><path d="M210 118 L210 172"/><path d="M210 118 L300 160"/>
  </g>
  <g class="nt-dashes" stroke="var(--nt-amber)" stroke-width="1.6" fill="none" stroke-linecap="round">
    <path d="M210 62 L120 40"/><path d="M210 62 L300 40"/>
    <path d="M210 62 L210 118"/>
    <path d="M210 118 L120 160"/><path d="M210 118 L210 172"/><path d="M210 118 L300 160"/>
  </g>
  <g fill="var(--nt-surface)" stroke="var(--nt-teal)" stroke-width="1.6">
    <rect x="196" y="46" width="28" height="18" rx="5"/>
    <rect x="196" y="110" width="28" height="18" rx="5"/>
  </g>
  <g fill="var(--nt-teal)">
    <circle cx="120" cy="40" r="4.5"/><circle cx="300" cy="40" r="4.5"/>
    <circle cx="120" cy="160" r="4.5"/><circle cx="300" cy="160" r="4.5"/>
  </g>
  <circle class="nt-pulse" cx="210" cy="172" r="5" fill="var(--nt-amber)"/>
  <text x="210" y="34" text-anchor="middle" fill="var(--nt-ink-2)" font-size="10" font-family="ui-monospace, monospace">192.168.1.0/24</text>
  <text x="210" y="88" text-anchor="middle" fill="var(--nt-ink-2)" font-size="9" font-family="ui-monospace, monospace">R1</text>
  <text x="210" y="146" text-anchor="middle" fill="var(--nt-ink-2)" font-size="9" font-family="ui-monospace, monospace">SW1</text>
</svg>`;
    return holder;
}
