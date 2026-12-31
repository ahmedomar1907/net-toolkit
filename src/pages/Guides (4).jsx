import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Bidi from '../bidi.jsx';
import { GUIDES } from '../data/data-guides.js';
import { Group, PageHead } from '../ui.jsx';

export default function Guides() {
    useEffect(() => {
        document.title = 'أدلة الأعطال — Network toolkit';
    }, []);

    return (
        <div className="nt-page">
            <PageHead rtl title="أدلة الأعطال" fact="مشكلة معروفة وعايز سببها والحل بالترتيب من غير ما تدوّر على جوجل، عشرة أدلة" />
            <Group rtl label="أدلة" heading="كل الأدلة">
                <div className="nt-tools">
                    {GUIDES.map((guide) => (
                        <Link key={guide.id} className="nt-tool" to={'/guide/' + guide.id}>
                            <span className="nt-tool-body">
                                <span className="nt-tool-head is-stacked">
                                    <span className="nt-tool-name" dir="rtl" lang="ar"><Bidi text={guide.fault || guide.title} /></span>
                                    <span className="nt-tool-ar" dir="rtl" lang="ar"><Bidi text={guide.topic || guide.en} /></span>
                                </span>
                                <span className="nt-tool-line is-clamped" dir="rtl" lang="ar"><Bidi text={guide.summary} /></span>
                            </span>
                            <span className="nt-tool-arrow" aria-hidden="true">›</span>
                        </Link>
                    ))}
                </div>
            </Group>
        </div>
    );
}
