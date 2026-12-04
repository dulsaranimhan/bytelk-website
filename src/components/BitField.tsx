"use client";

import { useEffect, useRef } from "react";

// A canvas grid of "bits" that light up around the cursor and in slow waves.
// Performance: the dim grid is painted once on a static canvas underneath. Each frame
// only draws the few warm cells, using sprites pre-rendered with their glow. No shadowBlur.
export function BitField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const baseRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const base = baseRef.current;
    if (!canvas || !base) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const GAP = 26;
    const W = 10;
    const H = 13;
    const PAD = 8; // room for the baked glow around a cell
    const SW = W + PAD * 2;
    const SH = H + PAD * 2;
    const LEVELS = 8;

    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let seed = new Float32Array(0);
    let sprites: HTMLCanvasElement | null = null;
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;
    let last = 0;

    // Row 0: dim cells at LEVELS brightness. Row 1: lit ember cells with glow.
    function buildSprites() {
      const s = document.createElement("canvas");
      s.width = SW * LEVELS * dpr;
      s.height = SH * 2 * dpr;
      const c = s.getContext("2d")!;
      c.scale(dpr, dpr);
      for (let l = 0; l < LEVELS; l++) {
        const v = l / (LEVELS - 1);
        const x = l * SW + PAD;
        c.fillStyle = `rgba(154,163,178,${0.05 + v * 0.18})`;
        c.beginPath();
        c.roundRect(x, PAD, W, H, 2.5);
        c.fill();
        c.save();
        c.shadowColor = "rgba(255,91,31,0.8)";
        c.shadowBlur = 3 + 9 * v;
        c.fillStyle = `rgba(255,91,31,${0.15 + v * 0.85})`;
        c.beginPath();
        c.roundRect(x, SH + PAD, W, H, 2.5);
        c.fill();
        c.restore();
      }
      sprites = s;
    }

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      dpr = 1; // soft glowing cells look the same at 1x and cost a fraction on retina screens
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      cols = Math.ceil(rect.width / GAP) + 1;
      rows = Math.ceil(rect.height / GAP) + 1;
      heat = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows).map(() => Math.random());
      buildSprites();
      // Static dim grid.
      base!.width = canvas.width;
      base!.height = canvas.height;
      const b = base!.getContext("2d")!;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          b.drawImage(sprites!, 0, 0, SW * dpr, SH * dpr, (c * GAP + (GAP - W) / 2 - PAD) * dpr, (r * GAP + (GAP - H) / 2 - PAD) * dpr, SW * dpr, SH * dpr);
      if (reduce) frame(0);
    }

    function onMove(e: PointerEvent) {
      if (!canvas) return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
    }

    function frame(t: number) {
      if (visible && !reduce) raf = requestAnimationFrame(frame);
      // ~40fps is plenty for a background and halves the work on slow laptops.
      if (t - last < 24) return;
      last = t;
      if (!canvas || !ctx || !sprites) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = t / 1000;
      const R = 170;
      const R2 = R * R;
      const sw = SW * dpr;
      const sh = SH * dpr;
      for (let r = 0; r < rows; r++) {
        const y = r * GAP + (GAP - H) / 2;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * GAP + (GAP - W) / 2;
          const s = Math.sin(c * 0.18 + r * 0.12 - time * 1.1);
          let target = s > 0.75 ? (s - 0.75) * 2.2 : 0; // narrow diagonal wave
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2) target = Math.max(target, 1 - Math.sqrt(d2) / R);
          }
          if (seed[i] > 0.9975) target = Math.max(target, 0.9);
          heat[i] += (target - heat[i]) * 0.14;
          if (Math.random() < 0.0015) seed[i] = Math.random();

          const v = heat[i];
          if (v < 0.06) continue; // the static grid already shows this cell
          const level = Math.min(LEVELS - 1, Math.round(v * (LEVELS - 1)));
          const lit = v > 0.18 && seed[i] > 0.35 ? 1 : 0;
          ctx.drawImage(sprites, level * sw, lit * sh, sw, sh, (x - PAD) * dpr, (y - PAD) * dpr, sw, sh);
        }
      }
    }

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible && !reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    if (!reduce) raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={baseRef} className="bitfield" aria-hidden="true" />
      <canvas ref={ref} className="bitfield" aria-hidden="true" />
    </>
  );
}
