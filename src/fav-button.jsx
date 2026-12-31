import { useLocation } from 'react-router-dom';
import { TOOLS } from './sections.js';
import { isFavorite, toggleFavorite, useStoreValue } from './lib/favorites.js';

// The star sits in the header on any tool page: one tap keeps the tool on the
// home page, another tap takes it off.
export default function FavButton() {
    const location = useLocation();
    const route = location.pathname;
    const tool = TOOLS[route.replace(/^\//, '')];
    useStoreValue(() => (tool ? isFavorite(route) : false));
    if (!tool) return null;
    const on = isFavorite(route);
    return (
        <button
            type="button"
            className={'nt-fav' + (on ? ' is-on' : '')}
            aria-pressed={on ? 'true' : 'false'}
            aria-label={on ? 'شيل من المفضلة' : 'حط في المفضلة'}
            title={on ? 'شيل من المفضلة' : 'حط في المفضلة'}
            onClick={() => toggleFavorite(route)}
        >
            <span aria-hidden="true">{on ? '★' : '☆'}</span>
        </button>
    );
}
