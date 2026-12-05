"use client";

import { useEffect, useState } from "react";

// The ByteLK Labs logo: a chip holding one byte, 01001011. Lit cells are the 1s.
export const BYTE = [0, 1, 0, 0, 1, 0, 1, 1];

const CELLS = [
  [22, 36], [44, 36], [66, 36], [88, 36],
  [22, 62], [44, 62], [66, 62], [88, 62],
];

type Props = {
  size?: number;
  /** Flip bits randomly before settling on 01001011. */
  boot?: boolean;
  /** Keep flickering a random bit now and then. */
  alive?: boolean;
  className?: string;
  chip?: string;
};

export function LogoMark({ size = 36, boot = false, alive = false, className, chip = "currentColor" }: Props) {
  const [bits, setBits] = useState<number[]>(BYTE);

  useEffect(() => {
    if (!boot && !alive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    if (boot) {
      let n = 0;
      const id = window.setInterval(() => {
        n++;
        if (n > 14) {
          window.clearInterval(id);
          setBits(BYTE);
          return;
        }
        setBits(BYTE.map((b, i) => (i < n - 6 ? b : Math.random() > 0.5 ? 1 : 0)));
      }, 70);
      timers.push(id);
    }
    if (alive) {
      const id = window.setInterval(() => {
        const i = Math.floor(Math.random() * 8);
        setBits((prev) => prev.map((b, j) => (j === i ? 1 - b : b)));
        window.setTimeout(() => setBits(BYTE), 220);
      }, 2600);
      timers.push(id);
    }
    return () => timers.forEach((id) => window.clearInterval(id));
  }, [boot, alive]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="ByteLK Labs logo"
    >
      <rect x="10" y="22" width="100" height="76" rx="18" fill={chip} />
      {CELLS.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="16"
          height="20"
          rx="4"
          fill={bits[i] ? "#ff5b1f" : "#8a909c"}
          opacity={bits[i] ? 1 : 0.45}
          style={{ transition: "fill .15s, opacity .15s" }}
        />
      ))}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      Byte<span className="ember">LK</span>
      <span className="wm-labs">Labs</span>
    </span>
  );
}
