"use client";

import { useEffect, useRef } from "react";

// A canvas grid of "bits" that light up around the cursor and in slow waves.
export function BitField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const GAP = 26;
    const W = 10;
    const H = 13;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let heat: Float32Array = new Float32Array(0);
    let seed: Float32Array = new Float32Array(0);
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let visible = true;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(rect.width / GAP) + 1;
      rows = Math.ceil(rect.height / GAP) + 1;
      heat = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows).map(() => Math.random());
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
      if (!canvas || !ctx) return;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      const time = t / 1000;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * GAP + (GAP - W) / 2;
          const y = r * GAP + (GAP - H) / 2;
          // Diagonal wave that sweeps across the grid.
          const wave = Math.max(0, Math.sin((c * 0.18 + r * 0.12) - time * 1.1)) ** 12;
          let target = wave * 0.55;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.sqrt(dx * dx + dy * dy);
            target = Math.max(target, Math.max(0, 1 - d / 170));
          }
          // Random sparkle.
          if (seed[i] > 0.9975) target = Math.max(target, 0.9);
          heat[i] += (target - heat[i]) * 0.12;
          if (Math.random() < 0.0015) seed[i] = Math.random();

          const v = heat[i];
          const lit = v > 0.18 && seed[i] > 0.35;
          if (lit) {
            ctx.fillStyle = `rgba(255,91,31,${0.15 + v * 0.85})`;
            ctx.shadowColor = "rgba(255,91,31,0.8)";
            ctx.shadowBlur = 12 * v;
          } else {
            ctx.fillStyle = `rgba(154,163,178,${0.05 + v * 0.18})`;
            ctx.shadowBlur = 0;
          }
          ctx.beginPath();
          ctx.roundRect(x, y, W, H, 2.5);
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    }

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="bitfield" aria-hidden="true" />;
}
