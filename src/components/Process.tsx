"use client";

import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { SplitHeading } from "./motion";

// Pinned section: the steps slide sideways while you scroll down.
export function Process({ t }: { t: Dictionary }) {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const extra = track.current.scrollWidth - window.innerWidth;
      setDistance(Math.max(0, extra + 48));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section ref={wrap} id="process" className="process" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="process__sticky">
        <div className="container process__head">
          <p className="kicker mono">{t.process.kicker}</p>
          <SplitHeading text={t.process.title} className="h2" />
          <div className="process__bar">
            <motion.span style={{ width: bar }} />
          </div>
        </div>
        <motion.div ref={track} className="process__track" style={{ x }}>
          {t.process.steps.map((s, i) => (
            <article key={s.n} className="step">
              <span className="step__n mono">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <StepArt index={i} />
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StepArt({ index }: { index: number }) {
  // A small row of bits that fills up step by step: 1 lit, 2 lit, ...
  return (
    <div className="step__bits" aria-hidden="true">
      {[...Array(8)].map((_, i) => (
        <span key={i} className={i < (index + 1) * 2 ? "on" : ""} />
      ))}
    </div>
  );
}
