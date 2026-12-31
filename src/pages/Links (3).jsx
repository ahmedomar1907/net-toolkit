import { useEffect } from 'react';
import { LINK_COUNT, LINK_GROUPS } from '../data/data-links.js';
import Bidi from '../bidi.jsx';
import { ar, arCount, Group, PageHead } from '../ui.jsx';

function host(url) {
    try {
        return new URL(url).hostname.replace(/^www\./, '');
    } catch (error) {
        return '';
    }
}

function LinkRow({ item }) {
    return (
        <a className="nt-link-row" href={item.url} target="_blank" rel="noopener noreferrer" dir="rtl" lang="ar">
            <span className="nt-link-body">
                <span className="nt-link-name"><Bidi text={item.name} /></span>
                <span className="nt-link-desc"><Bidi text={item.desc} /></span>
                {item.warn ? <span className="nt-link-warn"><Bidi text={item.warn} /></span> : null}
                <span className="nt-link-host" dir="ltr">{host(item.url)}</span>
            </span>
            <span className="nt-link-arrow" aria-hidden="true">‹</span>
        </a>
    );
}

export default function Links() {
    useEffect(() => {
        document.title = 'روابط مهمة — Network toolkit';
    }, []);

    return (
        <div className="nt-page">
            <PageHead
                rtl
                title="روابط مهمة"
               
                fact="لينكات رسمية متأكد إنها شغالة: نظام، تعريف طابعة، أداة صيانة."
            />
            {LINK_GROUPS.map((group) => (
                <Group
                    key={group.id}
                    rtl
                    label={arCount(group.items.length, { one: 'رابط واحد', two: 'رابطين', few: 'روابط', many: 'رابط' })}
                    heading={group.name}
                >
                    <div className="nt-link-list">
                        {group.items.map((item) => <LinkRow key={item.url + item.name} item={item} />)}
                    </div>
                </Group>
            ))}
            <p className="nt-page-foot" dir="rtl" lang="ar">
                {ar(LINK_COUNT)} رابط، كلهم من مواقع الشركات نفسها، وكل واحد اتفتح واتأكد إنه شغال.
            </p>
        </div>
    );
}
