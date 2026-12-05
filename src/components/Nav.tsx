"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary } from "@/content";
import { whatsappLink } from "@/content/site";
import { LogoMark, Wordmark } from "./LogoMark";

export function Nav({ t }: { t: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled ? "nav--solid" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav__inner">
        <a href="#top" className="nav__brand" aria-label="ByteLK Labs home">
          <LogoMark size={34} chip="#eef0f3" alive />
          <Wordmark className="nav__wm" />
        </a>
        <nav className="nav__links" aria-label="Main">
          {t.nav.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--sm btn--ember nav__cta" href={whatsappLink(t.contact.whatsappMessage)} target="_blank" rel="noreferrer">
          {t.nav.cta}
        </a>
        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav__mobile"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {t.nav.links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <span className="mono">0{i + 1}</span> {l.label}
              </motion.a>
            ))}
            <a className="btn btn--ember" href={whatsappLink(t.contact.whatsappMessage)} target="_blank" rel="noreferrer">
              {t.nav.cta}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
