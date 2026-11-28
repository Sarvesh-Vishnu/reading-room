// WritingArea.tsx — a plain page to write on. It grows with the text and keeps a tally
// of words that arrived by paste or drop, so only typed words grow the book.
import { useLayoutEffect, useRef } from "react";
import { countWords } from "../store/words";

interface Props {
  id: string;
  label: string;
  value: string;
  pastedWords: number;
  onChange(value: string, pastedWords: number): void;
  placeholder?: string;
  minRows?: number;
  autoFocus?: boolean;
}

export function WritingArea({ id, label, value, pastedWords, onChange, placeholder, minRows = 8, autoFocus }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const pasted = useRef(pastedWords);
  pasted.current = pastedWords;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);

  return (
    <>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        ref={ref}
        className="writing"
        value={value}
        rows={minRows}
        placeholder={placeholder}
        autoFocus={autoFocus}
        spellCheck
        onChange={(e) => onChange(e.target.value, pasted.current)}
        onPaste={(e) => {
          pasted.current += countWords(e.clipboardData.getData("text/plain"));
          onChange(ref.current?.value ?? value, pasted.current);
        }}
        onDrop={(e) => {
          pasted.current += countWords(e.dataTransfer.getData("text/plain"));
        }}
      />
    </>
  );
}
