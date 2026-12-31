import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { flushSync } from 'react-dom';
import { ThemeProvider, useTheme } from './theme.jsx';
import { SECTIONS, SECTION_OF, TOOLS } from './sections.js';
import Bidi from './bidi.jsx';
import { GUIDES } from './data/data-guides.js';
import Home from './pages/Home.jsx';
import Section from './pages/Section.jsx';
import About from './pages/About.jsx';
import Subnet from './pages/Subnet.jsx';
import Vlsm from './pages/Vlsm.jsx';
import Binary from './pages/Binary.jsx';
import Ports from './pages/Ports.jsx';
import Troubleshooting from './pages/Troubleshooting.jsx';
import Errors from './pages/Errors.jsx';
import Checklists from './pages/Checklists.jsx';
import Password from './pages/Password.jsx';
import Transfer from './pages/Transfer.jsx';
import Units from './pages/Units.jsx';
import Quiz from './pages/Quiz.jsx';
import Base from './pages/Base.jsx';
import Json from './pages/Json.jsx';
import Xml from './pages/Xml.jsx';
import Hash from './pages/Hash.jsx';
import Url from './pages/Url.jsx';
import Time from './pages/Time.jsx';
import Guides from './pages/Guides.jsx';
import Guide from './pages/Guide.jsx';
import Links from './pages/Links.jsx';
import Mac from './pages/Mac.jsx';
import Ipv6 from './pages/Ipv6.jsx';
import Cabling from './pages/Cabling.jsx';
import Wifi from './pages/Wifi.jsx';
import Commands from './pages/Commands.jsx';
import Dhcp from './pages/Dhcp.jsx';
import NotFound from './pages/NotFound.jsx';
import SearchPalette from './search-palette.jsx';
import { Toast } from './ui.jsx';
import FavButton from './fav-button.jsx';
import ShareButton from './share-button.jsx';
import ToolTrust from './tool-trust.jsx';
import { pushRecent } from './lib/favorites.js';
import { descriptionFor, setDescription } from './lib/meta.js';
import { Backdrop } from './art.jsx';

const CHROME_EN = {
    home: 'Home',
    tools: 'Tools',
    training: 'Training',
    reference: 'Reference',
    search: 'Search',
    install: 'Install app',
    about: 'About',
    privacy: 'All calculations run in your browser. Nothing leaves it.',
    light: 'Light',
    dark: 'Dark',
};

function ThemeSwitch({ en = false }) {
    const { theme, toggle } = useTheme();
    return (
        <button
            type="button"
            className="nt-theme"
            id="theme"
            onClick={toggle}
            aria-label={theme === 'light' ? 'Theme: light. Switch to dark' : 'Theme: dark. Switch to light'}
            title={en
                ? (theme === 'light' ? 'Light theme — tap for dark' : 'Dark theme — tap for light')
                : (theme === 'light' ? 'الوضع فاتح — اضغط للغامق' : 'الوضع غامق — اضغط للفاتح')}
        >
            <span className="nt-theme-icon" aria-hidden="true">{theme === 'light' ? '☀' : '☾'}</span>
            <span className="nt-theme-opts" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>
                <span className={'nt-theme-opt' + (theme === 'light' ? ' is-on' : '')}>{en ? CHROME_EN.light : 'فاتح'}</span>
                <span className="nt-theme-sep" aria-hidden="true">/</span>
                <span className={'nt-theme-opt' + (theme === 'dark' ? ' is-on' : '')}>{en ? CHROME_EN.dark : 'غامق'}</span>
            </span>
        </button>
    );
}

function InstallButton({ en = false }) {
    const [prompt, setPrompt] = useState(null);
    const [note, setNote] = useState(null);

    useEffect(() => {
        function onPrompt(event) {
            event.preventDefault();
            setPrompt(event);
        }
        window.addEventListener('beforeinstallprompt', onPrompt);
        return () => window.removeEventListener('beforeinstallprompt', onPrompt);
    }, []);

    async function onClick() {
        if (prompt) {
            prompt.prompt();
            await prompt.userChoice;
            setPrompt(null);
            return;
        }
        const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        setNote(en
            ? (mobile ? 'Use the share menu and pick "Add to Home Screen"' : 'Installing is for phones only')
            : (mobile ? 'من قائمة المشاركة اختار «إضافة إلى الشاشة الرئيسية»' : 'التثبيت على الموبايل بس'));
        setTimeout(() => setNote(null), 4000);
    }

    return (
        <button type="button" className="nt-install" id="install" onClick={onClick}>
            {note || (en ? CHROME_EN.install : 'ثبّت التطبيق')}
        </button>
    );
}

function SearchButton({ onOpen, en = false }) {
    return (
        <button type="button" className="nt-search-btn" onClick={onOpen} aria-label={en ? 'Search the site' : 'ابحث في الموقع'}>
            <span className="nt-search-icon" aria-hidden="true">⌕</span>
            <span className="nt-search-text" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>{en ? CHROME_EN.search : 'ابحث'}</span>
            <kbd className="nt-search-key" dir="ltr">Ctrl K</kbd>
        </button>
    );
}

// Where this page sits, and the way back up. The logo alone is not a way back.
const PAGE_EXTRA = {
    about: { section: null, title: 'About' },
    quiz: { section: 'training', title: 'امتحانات الشبكات' },
    guides: { section: 'reference', title: 'أدلة الأعطال' },
};

function Crumbs({ en = false }) {
    const location = useLocation();
    const parts = location.pathname.split('/').filter(Boolean);
    if (!parts.length) return null;
    const key = parts[0];
    const tool = TOOLS[key];
    let title = tool ? tool.ar : (PAGE_EXTRA[key] ? PAGE_EXTRA[key].title : '');
    if (key === 'guide') {
        const guide = GUIDES.find((item) => item.id === parts[1]);
        title = guide ? guide.title : 'دليل';
    }
    if (!title) return null;
    const sectionKey = tool ? SECTION_OF[key] : (PAGE_EXTRA[key] ? PAGE_EXTRA[key].section : (key === 'guide' ? 'reference' : null));
    const section = SECTIONS.find((item) => item.key === sectionKey);
    return (
        <div className="nt-crumbs">
            <Link
                className="nt-back"
                to={section ? '/section/' + section.key : '/'}
                dir={en ? 'ltr' : 'rtl'}
                lang={en ? 'en' : 'ar'}
            >
                <span aria-hidden="true">{en ? '‹' : '›'}</span>
                {en ? ' Back' : ' رجوع'}
            </Link>
            <nav
                className="nt-crumbs-trail"
                dir={en ? 'ltr' : 'rtl'}
                lang={en ? 'en' : 'ar'}
                aria-label={en ? 'Breadcrumb' : 'مسار التنقل'}
            >
                <Link to="/">{en ? 'Home' : 'الرئيسية'}</Link>
                <span className="nt-crumbs-sep" aria-hidden="true">{en ? '›' : '‹'}</span>
                {section ? (
                    <>
                        <Link to={'/section/' + section.key}><Bidi text={en ? section.en : section.ar} /></Link>
                        <span className="nt-crumbs-sep" aria-hidden="true">{en ? '›' : '‹'}</span>
                    </>
                ) : null}
                <span className="nt-crumbs-now"><Bidi text={title} /></span>
            </nav>
        </div>
    );
}

function Header({ onSearch, en = false }) {
    const location = useLocation();
    const key = location.pathname.split('/')[1] || '';
    const openSection = TOOLS[key]
        ? SECTION_OF[key]
        : PAGE_EXTRA[key]
            ? PAGE_EXTRA[key].section
            : key === 'guide' ? 'reference' : null;
    return (
        <header className="nt-head">
            <div className="nt-head-inner">
            <Link className="nt-brand-link" to="/">
                <span className="nt-brand-mark" aria-hidden="true" />
                <span className="nt-brand-name">Network toolkit</span>
            </Link>
            <FavButton />
            <ShareButton />
            <SearchButton onOpen={onSearch} en={en} />
            <ThemeSwitch en={en} />
            <InstallButton en={en} />
            <Link className="nt-all-tools" to="/" aria-label={en ? 'All tools' : 'كل الأدوات'}>‹</Link>
            <nav className="nt-tabs" id="nav" aria-label="Sections" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>
                <NavLink to="/" end>{en ? CHROME_EN.home : 'الرئيسية'}</NavLink>
                {SECTIONS.map((section) => (
                    <NavLink
                        key={section.key}
                        to={section.path || '/section/' + section.key}
                        className={section.key === openSection ? 'is-open-section' : undefined}
                    >{en ? CHROME_EN[section.key] : section.ar}</NavLink>
                ))}
            </nav>
            <p className="nt-privacy-badge" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>{en ? CHROME_EN.privacy : 'كل الحساب في المتصفح، مفيش بيانات بتخرج منه'}</p>
            </div>
        </header>
    );
}

function Footer({ en = false }) {
    return (
        <footer className="nt-foot">
            <p dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}><Link className="nt-foot-link" to="/about">{en ? CHROME_EN.about : 'عن الموقع'}</Link></p>
            <p className="nt-foot-privacy" dir={en ? 'ltr' : 'rtl'} lang={en ? 'en' : 'ar'}>{en ? CHROME_EN.privacy : 'كل الحساب في المتصفح، مفيش بيانات بتخرج منه'}</p>
        </footer>
    );
}

function Shell() {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchOpen, setSearchOpen] = useState(false);
    // /about is the one page whose chrome is English too.
    const isEnglish = location.pathname === '/about';

    // Ctrl+K or Cmd+K from anywhere, the way every tool the user knows works.
    useEffect(() => {
        function onKey(event) {
            if ((event.ctrlKey || event.metaKey) && String(event.key).toLowerCase() === 'k') {
                event.preventDefault();
                setSearchOpen((current) => !current);
                return;
            }
            // "/" opens the same box, unless the person is typing in a field.
            if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
                const tag = (event.target && event.target.tagName) || '';
                if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (event.target && event.target.isContentEditable)) return;
                event.preventDefault();
                setSearchOpen(true);
            }
        }
        function onOpenRequest() {
            setSearchOpen(true);
        }
        window.addEventListener('keydown', onKey);
        window.addEventListener('nt-search-open', onOpenRequest);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('nt-search-open', onOpenRequest);
        };
    }, []);

    // Navigation: a cross-fade with the View Transitions API where the browser
    // has it, the plain router where it does not. Same route either way.
    useEffect(() => {
        function onClick(event) {
            if (event.defaultPrevented || event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
            if (!link || link.target || link.hasAttribute('download')) return;
            const href = link.getAttribute('href') || '';
            if (href.slice(0, 2) !== '#/') return;
            if (!document.startViewTransition) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            event.preventDefault();
            document.startViewTransition(() => {
                flushSync(() => navigate(href.slice(1)));
            });
        }
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [navigate]);

    // A new route starts at the top; the home page keeps its place.
    useEffect(() => {
        if (location.pathname !== '/') window.scrollTo(0, 0);
        // Remember the tools opened, so the home page can offer them back.
        const key = location.pathname.replace(/^\//, '');
        const tool = TOOLS[key];
        if (tool) pushRecent(location.pathname);
        setDescription(tool
            ? tool.short
            : (descriptionFor(location.pathname)
                || 'أدوات شبكات ودعم فني بالعربي: حاسبة subnet وتقسيم VLSM وبورتات وأكواد ويندوز وأدلة وامتحانات، كلها في المتصفح من غير حساب.'));
    }, [location.pathname]);

    return (
        <>
        <Backdrop />
        <Header onSearch={() => setSearchOpen(true)} en={isEnglish} />
        {/* Outside .nt-shell on purpose: that box is its own stacking context,
            and the palette has to sit above the sticky header. */}
        <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} en={isEnglish} />
        <div className="nt-shell">
            <main id="app" className="nt-main">
                <Crumbs en={isEnglish} />
                <div className="nt-route is-entering" key={location.pathname}>
                    <Routes location={location}>
                        <Route path="/" element={<Home />} />
                        <Route path="/section/:key" element={<Section />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/subnet" element={<Subnet />} />
                        <Route path="/vlsm" element={<Vlsm />} />
                        <Route path="/binary" element={<Binary />} />
                        <Route path="/ports" element={<Ports />} />
                        <Route path="/troubleshooting" element={<Troubleshooting />} />
                        <Route path="/errors" element={<Errors />} />
                        <Route path="/checklists" element={<Checklists />} />
                        <Route path="/password" element={<Password />} />
                        <Route path="/transfer" element={<Transfer />} />
                        <Route path="/units" element={<Units />} />
                        <Route path="/quiz" element={<Quiz />} />
                        <Route path="/interview" element={<Quiz interview />} />
                        <Route path="/base" element={<Base />} />
                        <Route path="/json" element={<Json />} />
                        <Route path="/xml" element={<Xml />} />
                        <Route path="/hash" element={<Hash />} />
                        <Route path="/url" element={<Url />} />
                        <Route path="/time" element={<Time />} />
                        <Route path="/commands" element={<Commands />} />
                        <Route path="/dhcp" element={<Dhcp />} />
                        <Route path="/links" element={<Links />} />
                        <Route path="/mac" element={<Mac />} />
                        <Route path="/ipv6" element={<Ipv6 />} />
                        <Route path="/cabling" element={<Cabling />} />
                        <Route path="/wifi" element={<Wifi />} />
                        <Route path="/guides" element={<Guides />} />
                        <Route path="/guide/:id" element={<Guide />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
                <ToolTrust />
            </main>
            <Footer en={isEnglish} />
            <Toast />
        </div>
        </>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <Shell />
        </ThemeProvider>
    );
}
