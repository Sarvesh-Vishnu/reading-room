// CopySurface.tsx — copy a passage by hand, character by character, to read it slowly.
// No timer, no speed, no score, no sound. A mistyped character is marked so it can be fixed. Ported from reading-room/engine.jsx (TypingSurface).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { charsMatch } from "../engine/copy";

interface Props {
  text: string;
  onDone(): void;
}

export function CopySurface({ text, onDone }: Props) {
  const [typed, setTyped] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const finished = useRef(false);

  useEffect(() => {
    setTyped("");
    finished.current = false;
    inputRef.current?.focus({ preventScroll: true });
  }, [text]);

  function onChange(v: string) {
    if (finished.current) return;
    const next = v.replace(/\n/g, " ").slice(0, text.length);
    setTyped(next);
    if (next.length === text.length) {
      finished.current = true;
      onDone();
    }
  }

  useLayoutEffect(() => {
    const i = typed.length;
    const el = charRefs.current[i] ?? charRefs.current[i - 1];
    const caret = caretRef.current;
    if (!el || !caret) return;
    const atEnd = i >= text.length;
    caret.style.transform = `translate(${atEnd ? el.offsetLeft + el.offsetWidth : el.offsetLeft}px, ${el.offsetTop}px)`;
    caret.style.height = `${el.offsetHeight}px`;
  }, [typed, text, focused]);

  const chars = useMemo(() => text.split(""), [text]);
  charRefs.current = [];
  const progress = text.length ? typed.length / text.length : 0;

  return (
    <div className="copy">
      <div
        ref={boxRef}
        className={"copy-text" + (focused ? " is-focused" : "")}
        onClick={() => inputRef.current?.focus()}
        aria-hidden="true"
      >
        <span ref={caretRef} className="copy-caret" />
        {chars.map((ch, i) => {
          const state = i < typed.length ? (charsMatch(ch, typed[i]) ? "ok" : "bad") : "ahead";
          return (
            <span key={i} ref={(el) => { charRefs.current[i] = el; }} className={`ch ch-${state}`}>
              {ch}
            </span>
          );
        })}
      </div>
      <label className="sr-only" htmlFor="copy-input">
        Type the passage: {text}
      </label>
      <textarea
        id="copy-input"
        ref={inputRef}
        className="copy-input"
        value={typed}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onPaste={(e) => e.preventDefault()}
        onDrop={(e) => e.preventDefault()}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        rows={1}
      />
      <div className="copy-foot">
        <div className="hairbar" role="progressbar" aria-label="Copied so far" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <p className="label">
          {typed.length === 0
            ? focused
              ? "Start typing. Curly quotes and dashes accept the plain key."
              : "Tap or click the passage to start copying."
            : `${typed.length} of ${text.length} characters`}
        </p>
      </div>
    </div>
  );
}
