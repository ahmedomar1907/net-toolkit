import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const KEY = 'network-toolkit-theme';
const ThemeContext = createContext({ theme: 'dark', toggle: () => {} });

// Same rule as the inline script in index.html: dark is the default, and light
// only if the visitor chose it and the browser kept it. The system preference
// is not consulted. Keeping the two in step is what stops the page from
// repainting in a different theme on the first render.
function stored() {
    try {
        const saved = window.localStorage.getItem(KEY);
        if (saved === 'light' || saved === 'dark') return saved;
    } catch (error) {
        /* fall through to the default */
    }
    return 'dark';
}

// React adopts the theme the head script already put on <html> instead of
// working it out again, so the first render can never disagree with the paint
// that is already on screen. stored() stays as the fallback for a page where
// that script did not run.
function initial() {
    const painted = document.documentElement.getAttribute('data-theme');
    if (painted === 'light' || painted === 'dark') return painted;
    return stored();
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(initial);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            window.localStorage.setItem(KEY, theme);
        } catch (error) {
            /* the switch still works for this visit */
        }
    }, [theme]);

    // One short colour fade when the theme changes, then the class comes off so
    // nothing else on the page inherits a global transition.
    const toggle = useCallback(() => {
        const root = document.documentElement;
        root.classList.add('nt-theme-anim');
        window.clearTimeout(toggle._timer);
        toggle._timer = window.setTimeout(() => root.classList.remove('nt-theme-anim'), 320);
        setTheme((current) => (current === 'light' ? 'dark' : 'light'));
    }, []);

    return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    return useContext(ThemeContext);
}
