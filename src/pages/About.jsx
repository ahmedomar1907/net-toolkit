import { useEffect } from 'react';
import { PageHead } from '../ui.jsx';
import Owner from './Owner.jsx';

// This page is English from top to bottom: the only page on the site that is.
// Every line below comes from Ahmed's own CV, word for word. The rest of the
// site stays Arabic.

const EXPERIENCE = [
    {
        role: 'Technical Support (Voice)',
        org: 'Xceed, Cairo · 03/2026 – 10/2026',
        line: 'Arabic voice technical support for broadband customers. Diagnosed and resolved ADSL/VDSL and router faults during the call.',
    },
    {
        role: 'Military Service — IT Help Desk',
        org: 'Systems Branch, Armed Forces Financial Affairs Authority · 1 yr 3 months',
        line: 'IT help desk support for internal users.',
    },
];

const EDUCATION = [
    {
        role: 'B.Sc. Computers and Information — Information Technology',
        org: '2024 · Grade: Very Good',
    },
];

const TRAINING = [
    {
        role: 'CCNA course completed',
        org: 'Self-study with Cisco Packet Tracer labs. Certificate not yet taken.',
    },
];

const SKILLS = [
    'Windows troubleshooting',
    'ADSL/VDSL and routers',
    'LAN/WAN fundamentals',
    'Cisco Packet Tracer',
    'Excel and data entry',
    'Arabic and English',
];

const LANGUAGES = ['Arabic — native', 'English — strong reading and writing'];

const SITE_POINTS = [
    {
        title: 'For beginners and interview prep',
        line: 'Every tool comes with steps and an Arabic explanation, plus short practice exams with an answer for each question.',
    },
    {
        title: 'For daily work',
        line: 'Step-by-step troubleshooting, Windows error codes, and checklists to run through before you escalate.',
    },
    {
        title: 'Works offline',
        line: 'Everything runs in your browser. No sign-up and nothing sent to a server; only your theme choice and the last tool you opened are kept on this device.',
    },
];

function Row({ item }) {
    return (
        <article className="nt-cv-item">
            <p className="nt-cv-role" dir="ltr" lang="en">{item.role}</p>
            <p className="nt-cv-org" dir="ltr" lang="en">{item.org}</p>
            {item.line ? <p className="nt-cv-line" dir="ltr" lang="en">{item.line}</p> : null}
        </article>
    );
}

function Block({ id, title, children }) {
    return (
        <section className="nt-cv-block" id={id}>
            <h2 className="nt-cv-heading" dir="ltr" lang="en">{title}</h2>
            {children}
        </section>
    );
}

export default function About() {
    useEffect(() => {
        document.title = 'About — Network toolkit';
    }, []);

    const CV = import.meta.env.BASE_URL + 'Ahmed-Omar-CV.pdf';

    return (
        <div className="nt-page nt-about is-en" dir="ltr" lang="en">
            <PageHead
                title="About"
                intro="Ahmed Omar Mohamed — IT support and networks, based in Beni Suef, Egypt, open to relocating to Cairo."
            />

            <Owner locale="en" actions={false} />

            <Block id="experience" title="Experience">
                <div className="nt-cv-list">
                    {EXPERIENCE.map((item) => <Row key={item.role} item={item} />)}
                </div>
            </Block>

            <Block id="education" title="Education">
                <div className="nt-cv-list">
                    {EDUCATION.map((item) => <Row key={item.role} item={item} />)}
                </div>
            </Block>

            <Block id="training" title="Training & Courses">
                <div className="nt-cv-list">
                    {TRAINING.map((item) => <Row key={item.role} item={item} />)}
                </div>
            </Block>

            <Block id="skills" title="Skills">
                <div className="nt-badges">
                    {SKILLS.map((skill) => (
                        <span key={skill} className="nt-badge" dir="ltr" lang="en">{skill}</span>
                    ))}
                </div>
            </Block>

            <Block id="languages" title="Languages">
                <div className="nt-badges">
                    {LANGUAGES.map((item) => (
                        <span key={item} className="nt-badge" dir="ltr" lang="en">{item}</span>
                    ))}
                </div>
            </Block>

            <Block id="links" title="Links">
                <div className="nt-owner-actions">
                    <a className="nt-btn is-primary" href={CV} download="Ahmed-Omar-CV.pdf">Download CV</a>
                    <a className="nt-btn" href="https://www.linkedin.com/in/ahmed-omar-mohamed-925721393" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </Block>

            <Block id="site" title="This site">
                <ul className="nt-what-points">
                    {SITE_POINTS.map((point) => (
                        <li className="nt-what-point" key={point.title}>
                            <span className="nt-what-point-title" dir="ltr" lang="en">{point.title}</span>
                            <span className="nt-what-point-line" dir="ltr" lang="en">{point.line}</span>
                        </li>
                    ))}
                </ul>
                <p className="nt-trust" dir="ltr" lang="en">Everything runs in the browser. Nothing is sent to a server and no account is needed.</p>
            </Block>
        </div>
    );
}
