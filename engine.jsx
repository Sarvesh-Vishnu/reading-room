// engine.jsx — typing surface, WPM tracking, error analytics.
// Live speed is hidden during typing; all data is passed to onComplete.

const { useState, useEffect, useRef, useCallback, useMemo } = React;

function computeWpm(correctChars, ms) {
  if (ms <= 0) return 0;
  return Math.max(0, Math.round((correctChars / 5) / (ms / 60000)));
}
function computeAccuracy(correct, total) {
  if (total <= 0) return 100;
  return Math.max(0, Math.round((correct / total) * 100));
}

// Typographic marks a keyboard cannot easily make (curly quotes, en and em dashes,
// odd spaces) accept their plain form. Same table as writing-room/src/engine/copy.ts.
const CHAR_EQUIV = {
  "‘": "'", "’": "'", "‚": "'", "′": "'",
  "“": '"', "”": '"', "„": '"', "″": '"',
  "–": "-", "—": "-", "−": "-",
  " ": " ", " ": " ", " ": " ",
};
function charsMatch(expected, typed) {
  if (expected === typed) return true;
  if (expected === undefined || typed === undefined) return false;
  return (CHAR_EQUIV[expected] || expected) === (CHAR_EQUIV[typed] || typed);
}

function TypingSurface({
  text, onProgress, onComplete, onStart, onRestart,
  timeLimit = 0, paused = false, sound = true, resetKey = 0,
  personalBestWpm = 0,
}) {
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState(null);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);
  const [shake, setShake] = useState(false);

  const inputRef = useRef(null);
  const caretRef = useRef(null);
  const ghostRef = useRef(null);
  const containerRef = useRef(null);
  const charRefs = useRef([]);
  const audioRef = useRef(null);

  // Core refs (avoid stale closures in finish())
  const typedRef = useRef("");
  const keystrokesRef = useRef(0);
  const errorsRef = useRef(0);
  const startedRef = useRef(null);

  // Analytics refs — hidden from UI, revealed in results
  const keystrokeTimesRef = useRef([]); // [{ms, correct}]
  const wpmSamplesRef = useRef([]);      // [{ms, wpm}] rolling WPM over time
  const errorMapRef = useRef({});         // {char: count} — which chars were mistyped

  useEffect(() => {
    setTyped(""); setStartedAt(null); setNow(0); setDone(false);
    typedRef.current = "";
    keystrokesRef.current = 0; errorsRef.current = 0; startedRef.current = null;
    charRefs.current = [];
    keystrokeTimesRef.current = [];
    wpmSamplesRef.current = [];
    errorMapRef.current = {};
    if (inputRef.current) inputRef.current.focus();
  }, [resetKey]);

  // rAF clock for countdown
  useEffect(() => {
    if (!startedAt || done || paused) return;
    let raf;
    const tick = () => { setNow(performance.now()); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [startedAt, done, paused]);

  const elapsed = startedAt ? (now - startedAt) : 0;
  const remaining = timeLimit ? Math.max(0, timeLimit - elapsed / 1000) : 0;

  useEffect(() => {
    if (timeLimit && startedAt && !done && remaining <= 0) finish();
  }, [remaining, timeLimit, startedAt, done]);

  function beep(bad) {
    if (!sound) return;
    try {
      const ctx = audioRef.current || (audioRef.current = new (window.AudioContext || window.webkitAudioContext)());
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = "sine";
      o.frequency.value = bad ? 150 : 660;
      g.gain.setValueAtTime(bad ? 0.05 : 0.02, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      o.start(); o.stop(ctx.currentTime + 0.08);
    } catch (e) {}
  }

  function finish() {
    if (done) return;
    setDone(true);
    const ft = typedRef.current;
    let correct = 0;
    for (let i = 0; i < ft.length; i++) if (charsMatch(text[i], ft[i])) correct++;
    const ms = startedRef.current ? (performance.now() - startedRef.current) : 0;
    const ks = keystrokesRef.current || ft.length;

    // Push a final sample at the true end WPM
    if (ms > 400 && correct > 0) {
      wpmSamplesRef.current.push({
        ms: Math.round(ms),
        wpm: Math.min(computeWpm(correct, ms), 400),
      });
    }

    onComplete && onComplete({
      wpm: Math.min(computeWpm(correct, ms || 1), 400),
      accuracy: computeAccuracy(correct, ks),
      errors: errorsRef.current,
      timeMs: ms,
      chars: ft.length,
      correctChars: correct,
      wpmSamples: [...wpmSamplesRef.current],
      errorMap: { ...errorMapRef.current },
    });
  }

  const handleChange = (e) => {
    if (done || paused) return;
    const val = e.target.value;
    const clipped = val.slice(0, text.length);

    if (clipped.length > typed.length) {
      const idx = clipped.length - 1;
      const isCorrect = charsMatch(text[idx], clipped[idx]);
      const ms = startedRef.current ? performance.now() - startedRef.current : 0;

      keystrokesRef.current += 1;
      keystrokeTimesRef.current.push({ ms, correct: isCorrect });

      if (!isCorrect) {
        errorsRef.current += 1;
        setShake(true); setTimeout(() => setShake(false), 180);
        beep(true);
        const expected = text[idx];
        if (expected && expected.trim()) {
          errorMapRef.current[expected] = (errorMapRef.current[expected] || 0) + 1;
        }
      } else {
        beep(false);
      }

      // Rolling WPM sample every 10 keystrokes (15-key sliding window)
      if (keystrokesRef.current % 10 === 0) {
        const win = keystrokeTimesRef.current.slice(-15);
        if (win.length >= 5) {
          const span = win[win.length - 1].ms - win[0].ms;
          const ok = win.filter(k => k.correct).length;
          if (span > 300) {
            const rWpm = Math.min(Math.round((ok / 5) / (span / 60000)), 400);
            if (rWpm > 0) wpmSamplesRef.current.push({ ms: Math.round(ms), wpm: rWpm });
          }
        }
      }
    }

    if (!startedRef.current && clipped.length > 0) {
      const t = performance.now();
      startedRef.current = t;
      setStartedAt(t); setNow(t);
      onStart && onStart();
    }
    typedRef.current = clipped;
    setTyped(clipped);
    if (onProgress) {
      let cc = 0;
      for (let i = 0; i < clipped.length; i++) { if (charsMatch(text[i], clipped[i])) cc++; }
      onProgress({ typed: clipped, correctChars: cc, errors: errorsRef.current, progress: clipped.length / text.length });
    }
    if (clipped.length === text.length) setTimeout(finish, 30);
  };

  // Caret positioning — offsetTop/offsetLeft are in content coordinates relative to .ts-text.
  // The caret (position:absolute) scrolls with the container, so visual_Y = offsetTop − scrollTop.
  // Setting transform to offsetTop keeps caret aligned with the character regardless of when
  // scrollTop is updated, because both shift together.
  useEffect(() => {
    const idx = typed.length;
    const el = charRefs.current[idx] || charRefs.current[idx - 1];
    const caret = caretRef.current, wrap = containerRef.current;
    if (!el || !caret || !wrap) return;
    const atEnd = idx >= text.length;
    caret.style.transform = `translate(${atEnd ? el.offsetLeft + el.offsetWidth : el.offsetLeft}px, ${el.offsetTop}px)`;
    caret.style.height = el.offsetHeight + "px";
    const lineBot = el.offsetTop + el.offsetHeight;
    if (lineBot > wrap.scrollTop + wrap.clientHeight - el.offsetHeight) {
      wrap.scrollTop += el.offsetHeight;
    } else if (el.offsetTop < wrap.scrollTop) {
      wrap.scrollTop = Math.max(0, el.offsetTop - el.offsetHeight);
    }
  }, [typed, text, resetKey]);

  // Ghost caret — drifts at personal best WPM, creating a visible target to chase or beat.
  // Runs on every clock tick (now) so movement is smooth at 60fps.
  useEffect(() => {
    const ghost = ghostRef.current, wrap = containerRef.current;
    if (!ghost || !wrap) return;
    if (!personalBestWpm || !startedAt) { ghost.style.opacity = "0"; return; }
    const elapsedSec = (now - startedAt) / 1000;
    const ghostIdx = Math.max(0, Math.min(
      Math.floor(personalBestWpm * 5 / 60 * elapsedSec),
      text.length - 1
    ));
    const el = charRefs.current[ghostIdx];
    if (!el) return;
    ghost.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    ghost.style.height = el.offsetHeight + "px";
    ghost.style.opacity = "1";
  }, [now, startedAt, personalBestWpm, text, resetKey]);

  charRefs.current = [];
  const chars = text.split("").map((ch, i) => {
    let cls = "tc-pending";
    if (i < typed.length) cls = charsMatch(text[i], typed[i]) ? "tc-correct" : "tc-error";
    return (
      <span key={i} ref={el => (charRefs.current[i] = el)}
            className={"tc " + cls + (i === typed.length ? " tc-current" : "")}>
        {ch === " " ? " " : ch}
      </span>
    );
  });

  const progress = typed.length / text.length;

  return (
    <div className="ts-wrap">
      {/* Minimal progress strip — no live speed numbers */}
      <div className="ts-strip">
        {timeLimit > 0 && startedAt && (
          <span className="ts-remaining" style={{ color: remaining < 6 ? "var(--error)" : undefined }}>
            {Math.ceil(remaining)}<i>s</i>
          </span>
        )}
        <div className="ts-bar"><div className="ts-bar-fill" style={{ width: (progress * 100) + "%" }}></div></div>
        {timeLimit > 0 && !startedAt && (
          <span className="ts-remaining" style={{ opacity: .45 }}>{timeLimit}<i>s</i></span>
        )}
      </div>

      <div ref={containerRef} className={"ts-text" + (shake ? " ts-shake" : "")}
           onClick={() => inputRef.current && inputRef.current.focus()}>
        {personalBestWpm > 0 && <div ref={ghostRef} className="ts-ghost-caret"></div>}
        <div ref={caretRef} className={"ts-caret" + (paused || done ? " is-idle" : "")}></div>
        {chars}
      </div>

      <input ref={inputRef} className="ts-input" value={typed} onChange={handleChange}
             autoFocus autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck="false"
             onPaste={e => e.preventDefault()}
             onKeyDown={e => { if (e.key === "Tab") { e.preventDefault(); onRestart && onRestart(); } }}
             aria-label="Typing input" />

      {!startedAt && !done && (
        <div className="ts-hint fade">begin typing — the clock starts on your first keystroke</div>
      )}
    </div>
  );
}

Object.assign(window, { TypingSurface, computeWpm, computeAccuracy, charsMatch });
