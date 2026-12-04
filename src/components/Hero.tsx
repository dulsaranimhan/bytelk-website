"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content";
import { whatsappLink } from "@/content/site";
import { BitField } from "./BitField";
import { LogoMark, BYTE } from "./LogoMark";
import { ScrambleText } from "./ScrambleText";
import { Counter } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const chipY = useTransform(scrollYProgress, [0, 1], [0, 160]);

  // Chip tilts toward the cursor.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-1, 1], [-22, 22]), { stiffness: 80, damping: 16 });
  const rotX = useSpring(useTransform(py, [-1, 1], [18, -18]), { stiffness: 80, damping: 16 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [px, py]);

  return (
    <section ref={ref} className="hero" id="top">
      <BitField />
      <div className="hero__vignette" aria-hidden="true" />

      <motion.div className="hero__inner container" style={{ opacity: fade, y: lift }}>
        <div className="hero__copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span className="dot" /> {t.hero.eyebrow}
          </motion.p>

          <h1 className="hero__title">
            {[t.hero.titleTop, null, t.hero.titleBottom].map((line, i) => (
              <span className="line-mask" key={i}>
                <motion.span
                  className="line"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.4 + i * 0.12, ease }}
                >
                  {line ?? (
                    <span className="grad">
                      <ScrambleText words={t.hero.titleScramble} />
                    </span>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
          >
            <a className="btn btn--ember btn--glow" href={whatsappLink(t.contact.whatsappMessage)} target="_blank" rel="noreferrer">
              {t.hero.primary}
              <Arrow />
            </a>
            <a className="btn btn--ghost" href="#pricing">
              {t.hero.secondary}
            </a>
          </motion.div>

          <motion.dl
            className="hero__stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
          >
            {t.hero.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div className="hero__visual" style={{ y: chipY }} aria-hidden="true">
          <div className="chip3d__glow" />
          <motion.div
            className="chip3d"
            style={{ rotateX: rotX, rotateY: rotY }}
            initial={{ opacity: 0, scale: 0.6, rotateZ: -20 }}
            animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
            transition={{ duration: 1.4, delay: 0.3, ease }}
          >
            <div className="orbit orbit--1" />
            <div className="orbit orbit--2" />
            <div className="orbit orbit--3" />
            <div className="chip3d__face">
              <LogoMark size={260} boot alive chip="#1b1e25" />
            </div>
            <div className="chip3d__code mono">
              {BYTE.map((b, i) => (
                <motion.span
                  key={i}
                  className={b ? "on" : ""}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.07 }}
                >
                  {b}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#services"
        className="hero__scroll mono"
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="hero__scroll-line" />
        {t.hero.scroll}
      </motion.a>
    </section>
  );
}

export function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
