"use client";

import { Children, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import { useLang } from "./Lang";

const WA = "https://wa.me/201278699198";

// Same contact rows the home page shows publicly; the WhatsApp number
// stays behind its link here (approved board, 2026-12-22).
const contactRows = [
  ["email", "abdallahayman.dev@gmail.com", "mailto:abdallahayman.dev@gmail.com"],
  ["whatsapp", null, WA],
  ["github", "github.com/Abdallah-Ayman8", "https://github.com/Abdallah-Ayman8/"],
  ["linkedin", "linkedin.com/in/abdallah-ayman", "https://www.linkedin.com/in/abdallah-ayman-727811280/"],
];

// Fill-sweep label, same pattern as the Services buttons: a second
// copy rides inside the sliding fill (globals.css .fill-button).
function FillLabel({ children }) {
  return (
    <>
      {children}
      <span className="fill-wipe" aria-hidden="true">
        <span className="fill-label-dark" data-label={typeof children === "string" ? children : ""} />
      </span>
    </>
  );
}

const accentButton =
  "fill-button inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-[#d98a68] px-7 py-3.5 font-semibold text-[#1c1712] shadow-[0_4px_18px_-7px_rgba(217,138,104,0.186)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68] sm:w-auto";
const outlineButton =
  "fill-button inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full border border-[#333333] bg-[#161616] px-7 py-3.5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68] sm:w-auto";


// Stacked-card expansion (approved video, 2026-12-22): cards rest as ONE
// stacked card (7px sideways / -4px up per card, no rotation) and expand
// into their grid places in order when the section is reached (~75% of
// the viewport), ~900ms cubic-bezier(0.22,1,0.36,1) with a 70ms stagger.
// Scrolling back up past the trigger re-stacks them in reverse; scrolling
// down replays. Transform/opacity only, grid height reserved from the
// start so nothing jumps. Without JS (or reduced motion) every card
// simply shows in place. anchor "center" = stack centred on the grid
// (Skills); anchor "start" = stack on the language side, left in
// English / right in Arabic (How I Work, first grid cell).
// Phone (<640px, Instinct retest 2026-12-22): the single-column group is
// taller than the screen, so the 75% trigger fired while the stack was
// still in the bottom quarter and the expansion played below the fold —
// by the time the visitor arrived it read as a plain list. On phones the
// stack therefore rests in view first: it expands when the group top
// reaches ~50% of the viewport and re-stacks when it drops back below
// ~65% (hysteresis, no flicker). Phone cards are full-width, so the 7px
// offsets also clipped at the screen edge; the phone stack is centred
// as a whole and scaled to 0.94 while stacked so every layered edge
// stays inside the container, growing to full size as it expands.
// Tablet (640-1023px, approved 2026-12-22): Skills wrap 2 x 3 and
// How I Work wraps 3 + 2 with the second row start-aligned (left in
// English / right in Arabic, not centred); same stack/expand/reverse.
// Desktop behaviour is unchanged.
function ExpandCards({ as: Tag = "div", itemAs: Item = "div", anchor = "center", lang, className = "", itemClassName, children }) {
  const boxRef = useRef(null);
  const itemRefs = useRef([]);
  const [deltas, setDeltas] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [animate, setAnimate] = useState(false);
  const items = Children.toArray(children);
  const n = items.length;

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const side = lang === "ar" ? -1 : 1;
    const measure = () => {
      const els = itemRefs.current.filter(Boolean);
      if (els.length !== n) return;
      const first = els[0];
      const phone = window.innerWidth < 640;
      setDeltas(els.map((el, i) => {
        const anchorLeft = anchor === "start" ? first.offsetLeft : (box.clientWidth - el.offsetWidth) / 2;
        return {
          // Phone: centre the whole stack extent (offsets peek toward
          // the language side) instead of pushing full-width cards
          // past the screen edge.
          x: phone
            ? side * 7 * i - (side * 7 * (n - 1)) / 2 - el.offsetLeft + first.offsetLeft
            : anchorLeft - el.offsetLeft + side * 7 * i,
          y: first.offsetTop - el.offsetTop - 4 * i,
          s: phone ? 0.94 : 1,
        };
      }));
    };
    const check = () => {
      const r = box.getBoundingClientRect();
      if (window.innerWidth < 640) {
        // Phone: let the stack rest in view, expand at ~50% of the
        // viewport, re-stack below ~65% (see note above).
        setExpanded((prev) =>
          r.top < window.innerHeight * 0.5 ? true : r.top > window.innerHeight * 0.65 ? false : prev
        );
      } else {
        setExpanded(r.top < window.innerHeight * 0.75);
      }
    };
    measure();
    check();
    const raf = requestAnimationFrame(() => setAnimate(true));
    const onResize = () => { measure(); check(); };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", onResize);
    };
  }, [anchor, lang, n]);

  return (
    <Tag ref={boxRef} data-expand-group={anchor} data-expanded={expanded ? "true" : "false"} className={`relative ${className}`}>
      {items.map((child, i) => {
        const d = deltas?.[i];
        const delay = (expanded ? i : n - 1 - i) * 70;
        return (
          <Item
            key={child.key ?? i}
            ref={(el) => { itemRefs.current[i] = el; }}
            data-expand-card={i}
            className={`relative ${itemClassName ? itemClassName(i) : ""}`}
            style={d ? {
              transform: expanded ? "translate3d(0,0,0) scale(1)" : `translate3d(${d.x}px, ${d.y}px, 0) scale(${d.s})`,
              opacity: expanded || i === 0 ? 1 : 0.9,
              zIndex: expanded ? undefined : n - i,
              transition: animate
                ? `transform 900ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, opacity 900ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`
                : "none",
            } : undefined}
          >
            {child}
          </Item>
        );
      })}
    </Tag>
  );
}

export default function AboutContent() {
  const { lang, t, prefix } = useLang();
  const a = t.about;
  const s = t.services;
  return (
    <>
      <Header absolute />
      <main id="main">
        <div className="relative mx-auto max-w-[1100px] overflow-x-clip px-4 py-12 sm:px-6 sm:py-16">
          {/* Hero: name, role, intro, actions + spec table */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-y-0">
            <div>
              <p data-reveal="fade" className="font-mono text-xs tracking-widest text-[#d98a68]">{a.eyebrow}</p>
              <h1 data-reveal="left" data-reveal-delay="80" className="h1 mt-4">
                <span dir={lang === "ar" ? "rtl" : "ltr"} className={lang === "ar" ? "arabic-name" : undefined}>
                  {t.name}<span className="text-[#d98a68]">.</span>
                </span>
              </h1>
              <p data-reveal="up" data-reveal-delay="150" className="mt-2.5 text-[17px] tracking-[-.012em] text-[#b5a898] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
                {t.role}
              </p>
              <p data-reveal="up" data-reveal-delay="220" className="body-copy mt-6">
                {t.hero.intro}
              </p>
              <div data-reveal="pop" data-reveal-delay="300" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={WA} target="_blank" rel="noreferrer" style={{ "--button-fill": "#f1e8db" }} className={accentButton}>
                  <FillLabel>{t.contact.whatsapp}</FillLabel>
                </a>
                <a href="/Abdallah-Ayman-CV.pdf?v=2" download="Abdallah Ayman | Front-End Developer.pdf" style={{ "--button-fill": "#d98a68" }} className={outlineButton}>
                  <FillLabel>{t.hero.downloadCv}</FillLabel>
                </a>
                <Link href={`${prefix}/cv`} style={{ "--button-fill": "#d98a68" }} className={outlineButton}>
                  <FillLabel>{t.hero.showCv}</FillLabel>
                </Link>
              </div>
            </div>
            <dl className="self-start">
              {a.spec.map(([key, value], i) => (
                <div
                  key={key}
                  data-reveal={i % 2 ? "left" : "right"} data-reveal-delay={180 + i * 90}
                  className="grid grid-cols-[88px_minmax(0,1fr)] items-baseline gap-3 border-t border-[#333333] py-2.5 font-mono text-[13px] leading-[1.5] last:border-b last:border-[#333333]"
                >
                  <dt className="mono-label text-[10.5px]">{key}</dt>
                  <dd dir="auto">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Detailed story */}
          <section className="mt-[var(--space-section)]">
            <h2 data-reveal="left" className="h2">{a.storyTitle}<span className="text-[#d98a68]">.</span></h2>
            {/* About Me as a normal paragraph (approved video): one
                flowing column, no boxes or columns. */}
            <div className="mt-6 max-w-[760px] space-y-5">
              {a.story.map((p, i) => (
                <p key={i} data-reveal="up" data-reveal-delay={i * 130} className={`text-[17px] text-[#cdbfb2] sm:text-[18px] ${lang === "ar" ? "leading-[1.9]" : "leading-[1.75]"}`}>
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* Skills & tools (the 6 CV rows) */}
          <section className="mt-[var(--space-section)]">
            <h2 data-reveal="left" className="h2">{t.cv.skills}<span className="text-[#d98a68]">.</span></h2>
            <ExpandCards anchor="center" lang={lang} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.cv.skillRows.map(([label, value], i) => (
                <div key={label} className="premium-card h-full rounded-3xl border border-[#333333] bg-[#161616] p-6 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:border-[#d98a68]/70 motion-reduce:transition-none">
                  <h3 className="mono-label text-[11px]">{label}</h3>
                  <p className="body-copy mt-3" dir="auto">{value}</p>
                </div>
              ))}
            </ExpandCards>
          </section>

          {/* What I build (Services packages, delivery days, no prices) */}
          <section className="mt-[var(--space-section)]">
            <h2 data-reveal="left" className="h2">{a.buildTitle}<span className="text-[#d98a68]">.</span></h2>
            <p data-reveal="fade" className="body-copy mt-2">{s.packagesNote}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {s.packages.map((p, i) => (
                <div key={p.name} data-reveal="tilt" data-reveal-delay={i * 140} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
                  <Link
                    href={`${prefix}/services#packages`}
                    className={`group premium-card relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_11px_25px_-12px_rgba(217,138,104,0.112)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a68] focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none ${i === 1 ? "border-[#d98a68] bg-gradient-to-b from-[#d98a68]/[0.14] via-[#d98a68]/[0.05] to-transparent" : "border-[#333333] bg-[#161616]"}`}
                  >
                    {i === 1 && <span className="absolute -top-0 start-6 rounded-b-2xl bg-[#d98a68] px-3 py-1.5 text-xs font-bold text-[#1c1712]">{s.mostRequested}</span>}
                    <h3 className={`text-2xl font-bold ${i === 1 ? "mt-4" : ""}`}>{p.name}</h3>
                    <p className="font-mono text-xs opacity-60">{p.sub}</p>
                    <p className="mt-4 font-semibold text-[#d98a68]">{s.delivery}: {p.days}</p>
                    <ul className="mt-4 flex-1 space-y-2.5">
                      {p.feats.map((f) => (
                        <li key={f} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d98a68]/15 text-[11px] font-bold text-[#d98a68] transition-colors duration-300 group-hover:bg-[#d98a68] group-hover:text-[#1c1712]">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Selected projects with the always-visible Visit site pill */}
          <section className="mt-[var(--space-section)]">
            <h2 data-reveal="left" className="h2">{a.projectsTitle}<span className="text-[#d98a68]">.</span></h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {s.work.map(([title, d, img, href], i) => (
                <div key={title} data-reveal="tilt" data-reveal-delay={i * 140}>
                  <a href={href} target="_blank" rel="noreferrer" className="group premium-card block h-full overflow-hidden rounded-3xl border border-[#333333] bg-[#161616] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_13px_28px_-14px_rgba(217,138,104,0.124)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a68] focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none">
                    <span className="card-shine relative block overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt={title} className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none" />
                      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                      <span data-visit-pill className="absolute bottom-4 end-4 flex h-[46px] min-w-[min(148px,calc(100%-2rem))] max-w-[calc(100%-2rem)] overflow-hidden items-center justify-between gap-2.5 rounded-full border border-[#333333] bg-[#111111]/90 py-[7px] ps-4 pe-[7px] text-sm font-semibold text-[#f1e8db] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.8)] backdrop-blur transition-[background-color,border-color,color,transform] duration-300 ease-out group-hover:border-[#d98a68] group-hover:bg-[#d98a68] group-hover:text-[#1c1712] group-focus-visible:border-[#d98a68] group-focus-visible:bg-[#d98a68] group-focus-visible:text-[#1c1712] group-active:scale-95 motion-reduce:transition-none motion-reduce:group-active:scale-100">
                        {s.visitSite}
                        <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d98a68] text-[#1c1712] transition-colors duration-300 group-hover:bg-[#1c1712] group-hover:text-[#d98a68] group-focus-visible:bg-[#1c1712] group-focus-visible:text-[#d98a68] motion-reduce:transition-none">
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-[3px] group-hover:translate-x-[3px] rtl:-scale-x-100 rtl:group-hover:-translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 rtl:motion-reduce:group-hover:translate-x-0">
                            <path d="M7 17L17 7" />
                            <path d="M9 7h8v8" />
                          </svg>
                        </span>
                      </span>
                    </span>
                    <div className="p-6">
                      <h3 className="flex items-center justify-between gap-3 text-xl font-bold"><span dir="ltr">{title}</span><span aria-hidden="true" className="h-[3px] w-10 shrink-0 rounded-full bg-gradient-to-r from-[#d98a68] to-[#eec2ab] transition-[width] duration-500 group-hover:w-16 motion-reduce:transition-none" /></h3>
                      <p className="body-copy mt-2 line-clamp-4">{d}</p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* How I work (the 5 Services steps) */}
          <section className="mt-[var(--space-section)]">
            <h2 data-reveal="left" className="h2">{s.howTitle}</h2>
            <ExpandCards as="ol" itemAs="li" anchor="start" lang={lang} className="mt-8 grid gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {s.steps.map(([title, d], i) => (
                <div key={title} className="premium-card h-full rounded-3xl border border-[#333333] bg-[#161616] p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:border-[#d98a68]/70 motion-reduce:transition-none">
                  <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#333333] bg-[#222222] text-sm font-bold text-[#d98a68]">{i + 1}</span>
                  <h3 className="mt-4 text-[17px] font-bold">{title}</h3>
                  <p className="body-copy mt-2 text-[15px]">{d}</p>
                </div>
              ))}
            </ExpandCards>
          </section>

          {/* Contacts */}
          <section id="contact" className="mt-[var(--space-section)] scroll-mt-24 border-t border-[#333333] pt-12 sm:pt-16">
            <div className="grid grid-cols-12 gap-x-6 gap-y-6">
              <h2 data-reveal="left" className="h2 col-span-12 lg:col-span-6">
                {t.contact.title}<span className="text-[#d98a68]">.</span>
              </h2>
              <div className="col-span-12 border-t border-[#333333] lg:col-span-5 lg:col-start-8">
                {contactRows.map(([label, value, href], i) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    data-reveal="right" data-reveal-delay={i * 120}
                    className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#333333] py-3 text-[14px] transition-colors hover:text-[#d98a68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68] sm:text-[15px]"
                  >
                    <span className="mono-label text-[11px]">{t.contact[label]}</span>
                    <span dir={value ? "ltr" : undefined} className="min-w-0 break-words text-end">
                      {value || a.chatWhatsapp}
                    </span>
                  </a>
                ))}
              </div>
              <p data-reveal="fade" data-reveal-delay="520" className="mono-note col-span-12 mt-1">
                {t.contact.note}
              </p>
            </div>
          </section>

          {/* CTA to the Services form */}
          <section data-reveal="scale" className="mt-[var(--space-section)] rounded-3xl border border-[#333333] bg-[#101010] p-6 text-center sm:p-10">
            <h2 className="h2">{s.formTitle}</h2>
            <p className="body-copy mx-auto mt-3">{s.lede}</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link href={`${prefix}/services#contact-form`} style={{ "--button-fill": "#f1e8db" }} className={accentButton}>
                <FillLabel>{a.ctaButton}</FillLabel>
              </Link>
              <a href={WA} target="_blank" rel="noreferrer" style={{ "--button-fill": "#d98a68" }} className={outlineButton}>
                <FillLabel>{a.chatWhatsapp}</FillLabel>
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
