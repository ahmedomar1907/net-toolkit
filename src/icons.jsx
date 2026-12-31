import { ICONS } from './icons.js';

export default function Icon({ name, className = 'nt-tool-icon' }) {
    return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] || ICONS.home }} />;
}
