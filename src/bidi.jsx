// Latin words, numbers and mixed tokens inside an Arabic line get their own
// isolate, so the bidi algorithm cannot reorder them, split them across a line
// break, or move a number to the wrong end. One unit per token: an address
// like 192.168.1.0/24 stays whole, punctuation included.
const WORD = '[<]?[A-Za-z0-9\\/][A-Za-z0-9._\\-\\/:<>]*';
const LATIN = new RegExp(
    '((?:\\d+(?:\\.\\d+)?\\s(?:Mbps|Gbps|MB\\/s|kbps|bits?))|(?:' + WORD + '(?:\\s' + WORD + ')*))'
);

const ARABIC = /[\u0600-\u06FF]/;

// A real space character, not letter-spacing: copy, paste and a screen reader
// get the same words the eye sees. Arabic affixes (و، الـ، لـ) stay attached,
// which is how they are written.
function spaced(text) {
    return String(text == null ? '' : text)
        .replace(/\s+/g, ' ')
        // A whole Arabic word glued to a Latin one gets a real space. A prefix
        // (و، الـ، لـ) stays attached: that is how Arabic is written.
        .replace(/([\u0621-\u063A\u0641-\u064A]{2,})(?=[A-Za-z0-9])/g, '$1 ');
}

export default function Bidi({ text }) {
    // A pure Latin string needs no isolation: isolating each word would let the
    // surrounding RTL paragraph put the words back to front.
    // A label that is Latin all the way through is still one LTR unit: without
    // this, «/24» inside a right-to-left line comes out as «24/».
    if (!ARABIC.test(String(text))) {
        const value = spaced(text);
        return <span className={value.length > 24 ? 'lat lat-wrap' : 'lat'} dir="ltr">{value}</span>;
    }
    const parts = spaced(text).split(LATIN);
    return (
        <>
            {parts.map((part, index) => {
                if (!part) return null;
                return /^[A-Za-z0-9\/]/.test(part)
                    ? <span key={index} className="lat">{part}</span>
                    : <span key={index}>{part}</span>;
            })}
        </>
    );
}
