import { useEffect, useRef, useState } from 'react';
import { QUIZZES } from '../data/data-quiz.js';
import Bidi from '../bidi.jsx';
import { ar, Fraction, Group, PageHead, Progress, RowActions } from '../ui.jsx';

const STORE_KEY = 'network-toolkit-quiz-v1';
const INTERVIEW_SECONDS = 30;
const INTERVIEW_SIZE = 10;

// One pool of every question, shuffled, for the interview round.
function interviewPool() {
    const all = [];
    QUIZZES.forEach((quiz) => quiz.questions.forEach((question) => all.push(question)));
    for (let i = all.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const swap = all[i];
        all[i] = all[j];
        all[j] = swap;
    }
    return all.slice(0, INTERVIEW_SIZE);
}

// The quiz chrome is Arabic; the questions and their options stay English,
// the way an interview asks them, with the Arabic explanation underneath.
// Counts use the same Latin digits as the rest of the site.

function readScores() {
    try {
        const raw = window.localStorage.getItem(STORE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (error) {
        return {};
    }
}

function writeScores(scores) {
    try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(scores));
    } catch (error) {
        /* private mode: the round still works, it just is not remembered */
    }
}

function Head() {
    const perQuiz = QUIZZES[0] ? QUIZZES[0].questions.length : 10;
    return (
        <PageHead
            rtl
            title="امتحانات الشبكات"
            fact={'اختبر نفسك قبل انترفيو أو مراجعة، ' + ar(QUIZZES.length) + ' امتحانات، ' + ar(perQuiz) + ' أسئلة لكل واحد'}
        />
    );
}

export default function Quiz({ interview = false }) {
    useEffect(() => {
        document.title = 'تدريب: امتحانات الشبكات — Network toolkit';
    }, []);

    const startedOnce = useRef(false);
    const [scores, setScores] = useState(readScores);
    const [quiz, setQuiz] = useState(null);
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [wrong, setWrong] = useState([]);
    const [picked, setPicked] = useState(null);
    const [finished, setFinished] = useState(false);
    const [mode, setMode] = useState('practice');
    const [revealed, setRevealed] = useState(false);
    const [left, setLeft] = useState(INTERVIEW_SECONDS);

    function start(nextQuiz, nextMode = 'practice') {
        setMode(nextMode);
        setQuiz(nextQuiz);
        setIndex(0);
        setScore(0);
        setWrong([]);
        setPicked(null);
        setFinished(false);
        setRevealed(false);
        setLeft(INTERVIEW_SECONDS);
    }

    function startInterview() {
        start({ id: 'interview', ar: 'مقابلة سريعة', questions: interviewPool() }, 'interview');
    }

    // Interview round: a countdown per question, and the clock running out
    // counts as a wrong answer.
    useEffect(() => {
        if (mode !== 'interview' || !quiz || finished || picked !== null) return undefined;
        if (left <= 0) {
            answer(-1);
            return undefined;
        }
        const timer = setTimeout(() => setLeft((value) => value - 1), 1000);
        return () => clearTimeout(timer);
    }, [mode, quiz, finished, picked, left]);

    function back() {
        setQuiz(null);
        setFinished(false);
    }

    function answer(optionIndex) {
        if (picked !== null) return;
        const question = quiz.questions[index];
        const correct = question.answer - 1;
        setPicked(optionIndex);
        if (optionIndex === correct) setScore(score + 1);
        else setWrong((current) => current.concat([{ question, picked: optionIndex }]));
    }

    // Enter moves to the next question once an answer is in.
    useEffect(() => {
        function onKey(event) {
            if (event.key !== 'Enter' || picked === null || finished) return;
            const tag = (event.target && event.target.tagName) || '';
            if (tag === 'TEXTAREA' || tag === 'SELECT') return;
            event.preventDefault();
            next();
        }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [picked, finished, index, quiz]);

    function next() {
        if (index + 1 < quiz.questions.length) {
            setIndex(index + 1);
            setPicked(null);
            setRevealed(false);
            setLeft(INTERVIEW_SECONDS);
            return;
        }
        const previous = scores[quiz.id];
        const best = previous ? Math.max(previous.best, score) : score;
        const updated = { ...scores, [quiz.id]: { best, last: score, at: Date.now() } };
        setScores(updated);
        writeScores(updated);
        setFinished(true);
    }

    // On the interview route the round starts on arrival, so the card in the
    // training section lands straight in the timed questions.
    useEffect(() => {
        if (interview && !quiz && !startedOnce.current) {
            startedOnce.current = true;
            startInterview();
        }
    }, [interview, quiz]);

    if (!quiz) {
        return (
            <div className="nt-page">
                <Head />
                <p className="nt-use-line" dir="rtl" lang="ar">الأسئلة والخيارات بالإنجليزي زي ما بتجيلك في المقابلة أو الامتحان، والشرح والنتيجة بالعربي.</p>
                <Group rtl label="امتحان" heading="مقابلة سريعة">
                    <button type="button" className="nt-quiz-row nt-interview" onClick={startInterview}>
                        <span className="nt-quiz-text">
                            <span className="nt-tool-name" dir="rtl" lang="ar">وضع المقابلة</span>
                            <span className="nt-tool-line" dir="rtl" lang="ar">{'عشر أسئلة عشوائية من كل الامتحانات، ' + ar(INTERVIEW_SECONDS) + ' ثانية للسؤال، والنتيجة في الآخر من غير شرح.'}</span>
                        </span>
                        <span className="nt-card-label" dir="rtl" lang="ar">ابدأ</span>
                    </button>
                </Group>

                <Group rtl label="امتحانات" heading="اختار امتحان">
                    <div className="nt-cards">
                        {QUIZZES.map((item) => {
                            const best = scores[item.id];
                            return (
                                <button key={item.id} type="button" className="nt-quiz-row" onClick={() => start(item)}>
                                    <span className="nt-quiz-text">
                                        <span className="nt-tool-name" dir="ltr">{item.en}</span>
                                        <span className="nt-tool-ar" dir="rtl" lang="ar"><Bidi text={item.ar} /></span>
                                        <span className="nt-tool-line" dir="rtl" lang="ar">{ar(item.questions.length) + ' أسئلة'}</span>
                                    </span>
                                    <span className="nt-card-label" dir="rtl" lang="ar">
                                        {best ? <>أفضل نتيجة <Fraction top={ar(best.best)} bottom={ar(item.questions.length)} /></> : 'ابدأ'}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Group>
            </div>
        );
    }

    if (finished) {
        const total = quiz.questions.length;
        const verdict = score >= 8
            ? 'ده مستوى مقابلة. تمام.'
            : score >= 5
                ? 'نص الطريق. اقرأ الشرح تحت وجرّب تاني.'
                : 'محتاج لفة تانية، الشرح هو اللي بيثبت.';
        return (
            <div className="nt-page">
                <Head />
                <Group rtl label="النتيجة" heading={quiz.ar}>
                    <div className="nt-card">
                        <p className="nt-score" dir="rtl" lang="ar"><Fraction top={ar(score)} bottom={ar(total)} /></p>
                        <p className="nt-card-use" dir="rtl" lang="ar"><Bidi text={verdict} /></p>
                        <p className="nt-card-ar" dir="rtl" lang="ar">الدرجة اتحفظت على الجهاز، تقدر تقفل وتكمل بعدين.</p>
                    </div>
                </Group>
                {wrong.length ? (
                    <Group rtl label="مراجعة" heading="راجع إيه">
                        <div className="nt-cards">
                            {wrong.map((item, position) => (
                                <div key={position} className="nt-review-item">
                                    <p className="nt-step-title" dir="ltr">{item.question.q}</p>
                                    <p className="nt-card-use" dir="rtl" lang="ar">
                                        <span>إجابتك:</span>{' '}
                                        {item.picked >= 0
                                            ? <bdi dir="ltr">{item.question.options[item.picked]}</bdi>
                                            : <span dir="rtl" lang="ar">خلص الوقت</span>}
                                    </p>
                                    <p className="nt-card-use" dir="rtl" lang="ar">
                                        <span>الصح:</span>{' '}
                                        <bdi dir="ltr">{item.question.options[item.question.answer - 1]}</bdi>
                                    </p>
                                    <p className="nt-step-detail" dir="ltr">{item.question.en}</p>
                                    <p className="nt-step-ar" dir="rtl" lang="ar"><Bidi text={item.question.ar} /></p>
                                </div>
                            ))}
                        </div>
                    </Group>
                ) : null}
                <RowActions>
                    <button type="button" className="nt-btn is-primary" onClick={() => (mode === 'interview' ? startInterview() : start(quiz))}>جرّب تاني</button>
                    <button type="button" className="nt-btn" onClick={back}>كل الامتحانات</button>
                </RowActions>
            </div>
        );
    }

    const question = quiz.questions[index];
    const correct = question.answer - 1;

    return (
        <div className="nt-page">
            <Head />
            <Group rtl label="امتحان" heading={quiz.ar}>
                <p className="nt-use-line" dir="rtl" lang="ar">الأسئلة والخيارات بالإنجليزي زي ما بتجيلك في المقابلة أو الامتحان، والشرح والنتيجة بالعربي.</p>
                <div className="nt-quiz-head">
                    <p className="nt-card-label" dir="rtl" lang="ar">{'سؤال ' + ar(index + 1) + ' من ' + ar(quiz.questions.length)}</p>
                    <p className="nt-quiz-score" dir="rtl" lang="ar">{'صح ' + ar(score)}</p>
                    {mode === 'interview' ? (
                        <p className={'nt-timer' + (left <= 10 ? ' is-low' : '')} dir="rtl" lang="ar">
                            {picked !== null ? 'الوقت وقف' : ar(left) + ' ثانية'}
                        </p>
                    ) : null}
                </div>
                <Progress done={index + (picked !== null ? 1 : 0)} total={quiz.questions.length} label={<Fraction top={ar(index + (picked !== null ? 1 : 0))} bottom={ar(quiz.questions.length)} />} />
                <div className="nt-card">
                    <p className="nt-step-title nt-question" dir="ltr">{question.q}</p>
                    <div className="nt-opts">
                        {question.options.map((option, optionIndex) => {
                            let className = 'nt-opt';
                            if (picked !== null) {
                                // In the interview round nothing says right or wrong
                                // until the score page: the pick only shows as picked.
                                if (mode === 'interview') {
                                    if (optionIndex === picked) className += ' is-picked';
                                } else if (optionIndex === correct) {
                                    className += ' is-right';
                                } else if (optionIndex === picked) {
                                    className += ' is-wrong';
                                }
                            }
                            return (
                                <button key={optionIndex} type="button" className={className} dir="ltr" disabled={picked !== null} onClick={() => answer(optionIndex)}>
                                    <span className="nt-opt-key">{optionIndex + 1}</span>
                                    <span>{option}</span>
                                </button>
                            );
                        })}
                    </div>
                    {picked !== null ? (
                        <>
                            {mode === 'interview' ? (
                                <div className="nt-note">
                                    <p className="nt-note-title" dir="rtl" lang="ar">
                                        {picked < 0 ? 'خلص الوقت' : picked === correct ? 'صح' : 'مش الإجابة دي'}
                                    </p>
                                    <p className="nt-note-ar" dir="rtl" lang="ar">الشرح كامل في آخر المقابلة.</p>
                                </div>
                            ) : (
                                <div className="nt-note">
                                    <p className="nt-note-title" dir="rtl" lang="ar">{picked === correct ? 'صح' : 'مش الإجابة دي'}</p>
                                    {revealed ? (
                                        <>
                                            <p className="nt-step-detail" dir="ltr">{question.en}</p>
                                            <p className="nt-step-ar" dir="rtl" lang="ar"><Bidi text={question.ar} /></p>
                                        </>
                                    ) : (
                                        <button type="button" className="nt-link-btn" onClick={() => setRevealed(true)}>وريني الحل</button>
                                    )}
                                </div>
                            )}
                            <div className="nt-row-actions">
                                <button type="button" className="nt-btn is-primary" onClick={next}>
                                    {index + 1 === quiz.questions.length ? 'شوف النتيجة' : 'السؤال اللي بعده'}
                                </button>
                            </div>
                        </>
                    ) : null}
                </div>
            </Group>
        </div>
    );
}
