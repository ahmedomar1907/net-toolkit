// Hand-drawn SVG art, no images and no icon font: a small network for the hero,
// a magnifier for an empty result, and a broken cable for the 404 page.
// Every colour comes from the site's own variables, so light and dark both work,
// and every moving part is switched off by the reduced-motion rule at the end of
// style.css.

const LINKS = [
    'M210 74 L120 46',
    'M210 74 L300 46',
    'M210 74 L210 130',
    'M210 130 L120 176',
    'M210 130 L210 190',
    'M210 130 L300 176',
];

// The hero drawing: a router on top, a switch under it, devices around them.
export function HeroTopology() {
    return (
        <div className="nt-hero-art" aria-hidden="true">
            <svg viewBox="0 0 420 220">
                <defs>
                    <linearGradient id="nt-hero-glow" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="var(--nt-teal)" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="var(--nt-amber)" stopOpacity="0.06" />
                    </linearGradient>
                </defs>

                <circle cx="210" cy="112" r="96" fill="url(#nt-hero-glow)" opacity="0.4" />
                <circle className="nt-net-ring" cx="210" cy="112" r="74" fill="none" stroke="var(--nt-line-2)" strokeWidth="1" strokeDasharray="2 7" />

                <g className="nt-net-links" stroke="var(--nt-teal)" strokeOpacity="0.4" strokeWidth="1.4" fill="none">
                    {LINKS.map((d) => <path key={d} d={d} />)}
                </g>
                <g className="nt-net-flow" stroke="var(--nt-amber)" strokeWidth="1.6" strokeLinecap="round" fill="none" strokeDasharray="7 14">
                    {LINKS.map((d) => <path key={d} d={d} />)}
                </g>

                <g fill="var(--nt-surface)" stroke="var(--nt-teal)" strokeWidth="1.5">
                    <rect x="196" y="58" width="28" height="18" rx="5" />
                    <rect x="196" y="121" width="28" height="18" rx="5" />
                </g>
                <g fill="var(--nt-teal)" opacity="0.75">
                    <rect x="202" y="65" width="4" height="4" rx="1" />
                    <rect x="202" y="128" width="4" height="4" rx="1" />
                </g>

                <g fill="var(--nt-amber)">
                    <circle className="nt-net-node" cx="120" cy="46" r="4.5" />
                    <circle className="nt-net-node" cx="300" cy="46" r="4.5" style={{ animationDelay: '0.8s' }} />
                    <circle className="nt-net-node" cx="120" cy="176" r="4.5" style={{ animationDelay: '1.6s' }} />
                    <circle className="nt-net-node" cx="300" cy="176" r="4.5" style={{ animationDelay: '2.4s' }} />
                </g>
                <circle className="nt-net-node" cx="210" cy="190" r="5" fill="var(--nt-teal)" style={{ animationDelay: '1.2s' }} />

                <g fill="var(--nt-ink-2)" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" textAnchor="middle">
                    <text x="210" y="40" fontSize="10">192.168.1.0/24</text>
                    <text x="210" y="99" fontSize="9">R1</text>
                    <text x="210" y="161" fontSize="9">SW1</text>
                </g>
            </svg>
        </div>
    );
}

// An empty result: a magnifier over a small grid, so the page still has a face.
export function EmptyArt() {
    return (
        <svg className="nt-empty-art" viewBox="0 0 120 84" aria-hidden="true">
            <g stroke="var(--nt-line-2)" strokeWidth="1" fill="none">
                <path d="M8 20h104M8 44h104M8 68h104M26 8v68M58 8v68M90 8v68" strokeDasharray="2 6" />
            </g>
            <circle cx="52" cy="40" r="18" fill="none" stroke="var(--nt-teal)" strokeWidth="2" opacity="0.7" />
            <path d="M65 53l12 12" stroke="var(--nt-teal)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            <circle cx="46" cy="34" r="2.4" fill="var(--nt-amber)" />
            <circle cx="58" cy="44" r="2" fill="var(--nt-amber)" opacity="0.7" />
        </svg>
    );
}

// A cable pulled out of its socket: the link is broken, the way the URL is.
export function NotFoundArt() {
    return (
        <svg className="nt-notfound-art" viewBox="0 0 180 110" aria-hidden="true">
            <g stroke="var(--nt-line-2)" strokeWidth="1" fill="none">
                <path d="M6 24h168M6 56h168M6 88h168" strokeDasharray="2 8" />
            </g>
            <path d="M20 56h44" stroke="var(--nt-teal)" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            <path d="M118 56h42" stroke="var(--nt-amber)" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            <rect x="60" y="48" width="12" height="16" rx="3" fill="none" stroke="var(--nt-teal)" strokeWidth="2" opacity="0.8" />
            <rect x="108" y="48" width="12" height="16" rx="3" fill="none" stroke="var(--nt-amber)" strokeWidth="2" opacity="0.8" />
            <path className="nt-spark" d="M90 40l-5 9h7l-4 9" fill="none" stroke="var(--nt-amber)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Very faint geometry behind the whole page: two soft washes and a dot grid.
export function Backdrop() {
    return <div className="nt-backdrop" aria-hidden="true" />;
}
