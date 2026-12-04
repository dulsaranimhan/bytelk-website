import Image from "next/image";
import { getDictionary } from "@/content";
import { site, whatsappLink } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Hero, Arrow } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { ServiceIcon } from "@/components/Icons";
import { LogoMark, Wordmark } from "@/components/LogoMark";
import { CursorGlow, Parallax, Reveal, ScrollProgress, SplitHeading, TiltCard } from "@/components/motion";

export default function Home() {
  const t = getDictionary("en");

  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Nav t={t} />

      <main>
        <Hero t={t} />

        {/* Marquee */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...t.marquee, ...t.marquee].map((m, i) => (
              <span key={i}>
                {m}
                <i className="marquee__bit" />
              </span>
            ))}
          </div>
        </div>

        {/* Services */}
        <section id="services" className="section">
          <div className="container">
            <header className="section__head">
              <p className="kicker mono">{t.services.kicker}</p>
              <SplitHeading text={t.services.title} className="h2" />
              <Reveal delay={0.2}>
                <p className="lead">{t.services.lead}</p>
              </Reveal>
            </header>
            <div className="services">
              {t.services.items.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 0.08}>
                  <TiltCard className="service">
                    <div className="service__icon">
                      <ServiceIcon name={s.icon} />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <span className="service__tag mono">{s.tag}</span>
                    <span className="service__index mono">0{i + 1}</span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Process t={t} />

        {/* Work */}
        <section id="work" className="section">
          <div className="container">
            <header className="section__head">
              <p className="kicker mono">{t.work.kicker}</p>
              <SplitHeading text={t.work.title} className="h2" />
              <Reveal delay={0.2}>
                <p className="lead">{t.work.lead}</p>
              </Reveal>
            </header>
            <div className="work">
              {t.work.items.map((w, i) => (
                <Reveal key={w.title} delay={(i % 2) * 0.1} className={`work__cell ${"tall" in w && w.tall ? "work__cell--tall" : ""} work__cell--${i}`}>
                  <TiltCard className="work__card" max={5}>
                    <div className="browser">
                      <div className="browser__bar">
                        <i />
                        <i />
                        <i />
                        <span className="mono">{w.title.toLowerCase().replace(/[^a-z]+/g, "")}.lk</span>
                      </div>
                      <div className="browser__view">
                        <Parallax speed={0.25} className="browser__img">
                          <Image src={w.img} alt={`${w.title}, ${w.type}`} fill sizes="(max-width: 900px) 100vw, 50vw" />
                        </Parallax>
                      </div>
                    </div>
                    <div className="work__meta">
                      <div>
                        <h3>{w.title}</h3>
                        <p>
                          {w.type} · {w.place}
                        </p>
                      </div>
                      <span className="badge mono">{t.work.badge}</span>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section section--pricing">
          <div className="container">
            <header className="section__head">
              <p className="kicker mono">{t.pricing.kicker}</p>
              <SplitHeading text={t.pricing.title} className="h2" />
              <Reveal delay={0.2}>
                <p className="lead">{t.pricing.lead}</p>
              </Reveal>
            </header>
            <div className="plans">
              {t.pricing.packages.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.1}>
                  <div className={`plan ${"hot" in p && p.hot ? "plan--hot" : ""}`}>
                    {"hot" in p && p.hot && <span className="plan__flag mono">{t.pricing.popular}</span>}
                    <div className="plan__inner">
                      <p className="plan__name">{p.name}</p>
                      <p className="plan__note">{p.note}</p>
                      <p className="plan__price">
                        <span className="mono">Rs.</span>
                        {p.price}
                      </p>
                      <ul>
                        {p.features.map((f) => (
                          <li key={f}>
                            <span className="tick" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <a
                        className={`btn ${"hot" in p && p.hot ? "btn--ember btn--glow" : "btn--ghost"}`}
                        href={whatsappLink(`Hi ByteLK, I'm interested in the ${p.name} package (Rs. ${p.price}).`)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.pricing.cta} {p.name}
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="extras">
                <h3>{t.pricing.extrasTitle}</h3>
                <ul>
                  {t.pricing.extras.map(([name, price]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <i aria-hidden="true" />
                      <b className="mono">{price}</b>
                    </li>
                  ))}
                </ul>
                <p className="fine">{t.pricing.fine}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Why */}
        <section className="section why">
          <div className="container why__grid">
            <div className="why__intro">
              <p className="kicker mono">{t.why.kicker}</p>
              <SplitHeading text={t.why.title} className="h2" />
              <Reveal delay={0.2}>
                <p className="lead">{t.why.body}</p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="why__byte mono" aria-hidden="true">
                  {"01001011".split("").map((b, i) => (
                    <span key={i} className={b === "1" ? "on" : ""}>
                      {b}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="why__points">
              {t.why.points.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="point">
                    <span className="point__n mono">0{i + 1}</span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <div className="container faq__grid">
            <header>
              <p className="kicker mono">{t.faq.kicker}</p>
              <SplitHeading text={t.faq.title} className="h2" />
            </header>
            <Reveal>
              <Faq items={t.faq.items} />
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section cta">
          <div className="container">
            <div className="cta__box">
              <div className="cta__grid" aria-hidden="true" />
              <p className="kicker mono">{t.contact.kicker}</p>
              <SplitHeading text={t.contact.title} className="h2 cta__title" />
              <Reveal delay={0.2}>
                <p className="lead">{t.contact.lead}</p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="cta__actions">
                  <a className="btn btn--ember btn--glow btn--lg" href={whatsappLink(t.contact.whatsappMessage)} target="_blank" rel="noreferrer">
                    {t.contact.whatsapp}
                    <Arrow />
                  </a>
                  <a className="btn btn--ghost btn--lg" href={`mailto:${site.email}`}>
                    {t.contact.email}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <LogoMark size={44} chip="#eef0f3" />
            <div>
              <Wordmark className="footer__wm" />
              <p>{t.footer.tagline}</p>
              <p className="si">{t.footer.taglineSi}</p>
            </div>
          </div>
          <nav className="footer__links" aria-label="Footer">
            {t.nav.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="container footer__base">
          <span>
            © {t.footer.year} {site.name}. {t.footer.rights}
          </span>
          <span>{t.footer.samples}</span>
        </div>
        <div className="footer__giant" aria-hidden="true">
          Byte<span>LK</span>
        </div>
      </footer>
    </>
  );
}
