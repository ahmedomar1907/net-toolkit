import { Link } from 'react-router-dom';
import Bidi from '../bidi.jsx';

// The owner block: a face, the name, the site in two lines, the CV and LinkedIn.
// The photo is one file: public/ahmed-omar.jpg - replace it to change the face.
// The photo and the CV live beside the app, so the path follows wherever it is
// hosted: a root domain or a repository subpath.
const BASE = import.meta.env.BASE_URL;

// Two languages for the same block: Arabic on the home page, English on /about
// where the whole page is English.
const COPY = {
    ar: {
        name: 'أحمد عمر',
        bio: 'أنا أحمد عمر، أخصائي دعم فني وشبكات من بني سويف، وخريج كلية الحاسبات والمعلومات ٢٠٢٤. اشتغلت دعم فني لخطوط ADSL/VDSL والراوترات في قطاع الاتصالات، ودعم IT خلال خدمتي العسكرية في فرع النظم. عملت NetToolkit عشان أجمع أدوات الشبكات والمراجع والكويز اللي بحتاجها في شغلي في مكان واحد بالعربي، من غير حساب وكلها بتشتغل في متصفحك. حاليًا بدور على فرصة Help Desk أو Technical Support أو NOC.',
        badges: ['دعم ADSL/VDSL', 'راوترات وواي فاي', 'Windows troubleshooting', 'CCNA course completed', 'تشخيص أعطال'],
        cv: 'تحميل',
        linkedin: 'لينكدإن',
        about: 'عن الموقع وصاحبه',
        dir: 'rtl',
        lang: 'ar',
    },
    en: {
        name: 'Ahmed Omar',
        bio: 'I am Ahmed Omar, an IT support and networking specialist from Beni Suef, Egypt, and a 2024 graduate of the Faculty of Computers and Information. I worked technical support for ADSL/VDSL lines and routers in the telecom sector, and IT support during my military service in the systems branch. I built NetToolkit to keep the network tools, references and quizzes I use at work in one place, with no account and everything running in the browser. I am currently looking for a Help Desk, Technical Support or NOC role.',
        badges: ['ADSL/VDSL support', 'Routers and Wi-Fi', 'Windows troubleshooting', 'CCNA course completed', 'Troubleshooting'],
        cv: 'Download CV',
        linkedin: 'LinkedIn',
        about: 'About this site',
        dir: 'ltr',
        lang: 'en',
    },
};

function Role() {
    return (
        <p className="nt-owner-role" dir="ltr">
            <span className="nt-role-a">IT Support Engineer</span>
            <span className="nt-role-sep" aria-hidden="true">|</span>
            <span className="nt-role-b">Help Desk, Technical Support &amp; NOC</span>
        </p>
    );
}

function CvButton({ copy }) {
    return (
        <a className="nt-btn is-primary" href={BASE + 'Ahmed-Omar-CV.pdf'} download="Ahmed-Omar-CV.pdf">
            {copy.cv}
            {copy.lang === 'ar' ? <span className="lat"> CV</span> : null}
        </a>
    );
}

export default function Owner({ compact = false, locale = 'ar', actions = true }) {
    const copy = COPY[locale] || COPY.ar;

    if (compact) {
        return (
            <section className="nt-owner is-compact" dir={copy.dir} lang={copy.lang}>
                <div className="nt-owner-head">
                    <img className="nt-owner-photo" src={BASE + 'ahmed-omar.jpg'} alt="Ahmed Omar" width="56" height="56" decoding="async" />
                    <div className="nt-owner-id">
                        <p className="nt-owner-name" dir={copy.dir} lang={copy.lang}>{copy.name}</p>
                        <Role />
                    </div>
                </div>
                <div className="nt-owner-actions">
                    <Link className="nt-btn" to="/about">{copy.about}</Link>
                    <CvButton copy={copy} />
                </div>
            </section>
        );
    }

    return (
        <section className="nt-owner" dir={copy.dir} lang={copy.lang}>
            <div className="nt-owner-head">
                <img className="nt-owner-photo" src={BASE + 'ahmed-omar.jpg'} alt="Ahmed Omar" width="96" height="96" decoding="async" />
                <div className="nt-owner-id">
                    <p className="nt-owner-name" dir={copy.dir} lang={copy.lang}>{copy.name}</p>
                    <Role />
                </div>
            </div>
            <p className="nt-owner-bio" dir={copy.dir} lang={copy.lang}>
                {copy.lang === 'ar' ? <Bidi text={copy.bio} /> : copy.bio}
            </p>
            <div className="nt-badges">
                {copy.badges.map((badge) => (
                    <span key={badge} className="nt-badge" dir={copy.dir} lang={copy.lang}>
                        {copy.lang === 'ar' ? <Bidi text={badge} /> : badge}
                    </span>
                ))}
            </div>
            {actions ? (
                <div className="nt-owner-actions">
                    <CvButton copy={copy} />
                    <a className="nt-btn" href="https://www.linkedin.com/in/ahmed-omar-mohamed-925721393" target="_blank" rel="noopener noreferrer">{copy.linkedin}</a>
                </div>
            ) : null}
        </section>
    );
}
