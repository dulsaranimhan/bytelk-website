"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { TiltCard } from "./motion";

type Filter = "all" | string;

// Service cards link to #work-<category>. This section reads that hash,
// switches its filter and scrolls itself into view.
const WORK_HASH = "work-"; // page.tsx builds the same #work-<id> links

export function Work({ t }: { t: Dictionary["work"] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = new Set(t.filters.map((f) => f.id));
    const read = () => {
      const h = window.location.hash.slice(1);
      if (!h.startsWith(WORK_HASH)) return;
      const id = h.slice(WORK_HASH.length);
      if (!ids.has(id)) return;
      setFilter(id);
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [t.filters]);

  function choose(id: Filter) {
    setFilter(id);
    const hash = id === "all" ? "#work" : `#${WORK_HASH}${id}`;
    history.replaceState(null, "", hash);
  }

  const featured = t.featured.filter((f) => filter === "all" || f.tags.includes(filter));
  const showFeatured = featured.length > 0;
  const items = t.items.filter((w) => filter === "all" || w.tags.includes(filter));
  const counts = Object.fromEntries(
    t.filters.map((x) => [
      x.id,
      t.items.filter((w) => w.tags.includes(x.id)).length + t.featured.filter((f) => f.tags.includes(x.id)).length,
    ]),
  );

  return (
    <div ref={ref}>
      <div className="filters" role="tablist" aria-label="Filter work">
        <LayoutGroup id="work-filter">
          {[{ id: "all", label: t.all }, ...t.filters.filter((f) => counts[f.id] > 0)].map((x) => {
            const on = filter === x.id;
            return (
              <button
                key={x.id}
                role="tab"
                aria-selected={on}
                className={`filter ${on ? "is-on" : ""}`}
                onClick={() => choose(x.id)}
              >
                {on && <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="filter__label">{x.label}</span>
                <span className="filter__count mono">{x.id === "all" ? t.items.length + t.featured.length : counts[x.id]}</span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      <motion.div layout className="work">
        <AnimatePresence mode="popLayout">
          {featured.map((f) => (
            <motion.div
              key={f.title}
              layout
              className="work__cell work__cell--feature"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <TiltCard className="work__card feature" max={3}>
                <div className="feature__shots">
                  <div className="browser">
                    <div className="browser__bar">
                      <i />
                      <i />
                      <i />
                      <span className="mono">{f.url}</span>
                    </div>
                    <div className="browser__view">
                      <Image src={f.img} alt={`${f.title} website`} fill sizes="(max-width: 900px) 100vw, 60vw" />
                    </div>
                  </div>
                  <div className="phone" aria-hidden="true">
                    <Image src={f.imgMobile} alt="" fill sizes="160px" />
                  </div>
                </div>
                <div className="feature__info">
                  <span className="badge badge--real mono">{t.realBadge}</span>
                  <h3>{f.title}</h3>
                  <p className="feature__type">
                    {f.type} · {f.place}
                  </p>
                  <p className="feature__body">{f.body}</p>
                  <ul>
                    {f.built.map((b) => (
                      <li key={b}>
                        <span className="tick" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="feature__status mono">{f.status}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {items.map((w) => {
            const isSite = w.tags.includes("web") || w.tags.includes("app");
            const client = "client" in w && w.client;
            const real = client || ("real" in w && w.real);
            return (
            <motion.div
              key={w.title}
              layout
              className="work__cell"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <TiltCard className="work__card" max={5}>
                <div className="browser">
                  {isSite && (
                    <div className="browser__bar">
                      <i />
                      <i />
                      <i />
                      <span className="mono">{"domain" in w && w.domain ? w.domain : `${w.title.toLowerCase().replace(/[^a-z]+/g, "")}.lk`}</span>
                    </div>
                  )}
                  <div className={`browser__view ${"phone" in w && w.phone ? "browser__view--phone" : ""}`}>
                    {"phone" in w && w.phone ? (
                      <div className="phone phone--center">
                        <Image src={w.img} alt={`${w.title}, ${w.type}`} fill sizes="240px" />
                      </div>
                    ) : (
                      <Image src={w.img} alt={`${w.title}, ${w.type}`} fill sizes="(max-width: 900px) 100vw, 50vw" />
                    )}
                  </div>
                </div>
                <div className="work__meta">
                  <div>
                    <h3>{w.title}</h3>
                    <p>
                      {w.type} · {w.place}
                    </p>
                  </div>
                  <span className={`badge mono ${real ? "badge--real" : ""}`}>{client ? t.clientBadge : real ? t.realBadge : t.sampleBadge}</span>
                </div>
              </TiltCard>
            </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {!showFeatured && items.length === 0 && <p className="work__empty">{t.empty}</p>}
    </div>
  );
}
