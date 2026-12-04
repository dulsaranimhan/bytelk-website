"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "01<>/{}#$%&*+=?ABCDEFGHJKLMNPQRSTUVWXYZ";

// Cycles through words, decoding each one from random glyphs like a terminal.
export function ScrambleText({ words, interval = 2800 }: { words: string[]; interval?: number }) {
  const [text, setText] = useState(words[0]);
  const current = useRef(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let raf = 0;
    let timer = 0;

    function decode(to: string) {
      const from = current.current;
      current.current = to;
      const length = Math.max(from.length, to.length);
      const start = performance.now();
      const duration = 900;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        let out = "";
        for (let i = 0; i < length; i++) {
          const reveal = i / length < p;
          if (reveal) out += to[i] ?? "";
          else if (to[i] === " ") out += " ";
          else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setText(out.trimEnd() || to);
        if (p < 1) raf = requestAnimationFrame(step);
        else setText(to);
      };
      raf = requestAnimationFrame(step);
    }

    timer = window.setInterval(() => {
      index = (index + 1) % words.length;
      decode(words[index]);
    }, interval);

    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, [words, interval]);

  return (
    <span className="scramble" aria-live="off">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
