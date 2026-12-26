import type { CSSProperties } from "react";

/** Words come into focus one after another. */
export function TextEffect({ children }: { children: string }) {
  const words = children.split(" ");
  return words.map((word, i) => (
    <span key={i} className="inline-block animate-word-in" style={{ "--d": `${100 + i * 70}ms` } as CSSProperties}>
      {word}
      {i < words.length - 1 && "\u00A0"}
    </span>
  ));
}
