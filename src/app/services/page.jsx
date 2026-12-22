"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useLang } from "../../components/Lang";

const WA = "https://wa.me/201278699198";

// Reveal-on-scroll, both ways: scrolling down into the section
// animates it in to 100%; scrolling back past it reverses the
// animation to its initial state, so the next pass replays it.
// `fromTop` records which edge it left through, so it hides toward
// that edge and never flickers at the boundary. Reduced-motion users
// (and no-IO browsers) see everything immediately, permanently.
function useInView() {
  const ref = useRef(null);
  const [state, setState] = useState({ inView: false, fromTop: false });
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setState({ inView: true, fromTop: false });
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((s) => (s.inView ? s : { inView: true, fromTop: s.fromTop }));
        } else {
          const fromTop = entry.boundingClientRect.bottom <= 0;
          setState((s) => (!s.inView && s.fromTop === fromTop ? s : { inView: false, fromTop }));
        }
      },
      { threshold: 0, rootMargin: "-9% 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, state.inView, state.fromTop];
}


// Fill-sweep label: a second copy rides inside the sliding fill (globals.css
// .fill-button), so the wipe uncovers the new colour instead of repainting.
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

export default function Services() {
  const { lang, t, prefix } = useLang();
  const s = t.services;
  const [form, setForm] = useState({ name: "", phone: "", pkg: null, msg: "" });
  const [openFaq, setOpenFaq] = useState(null);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);
  const [processRef, processIn] = useInView();
  const stepsRef = useRef(null);
  const stepsTrackRef = useRef(null);
  const stepsFillRef = useRef(null);

  // Mobile How-we-work timeline (approved video): a vertical line beside
  // every card — left in English, right in Arabic via logical `start` —
  // with a numbered circle on the line beside each card. The accent fill
  // is scrubbed directly to scroll: it draws down as you scroll, retreats
  // the way it came on scroll up (circles un-light, cards reverse via
  // data-reveal), and replays scrolling down. Transform only, no blur.
  // Reduced motion: line fully drawn, every circle lit, static.
  useEffect(() => {
    const list = stepsRef.current;
    const track = stepsTrackRef.current;
    const fill = stepsFillRef.current;
    if (!list || !track || !fill) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.innerWidth >= 640) return;
      const items = [...list.querySelectorAll(":scope > li")];
      const circles = [...list.querySelectorAll("[data-step-circle]")];
      if (!items.length) return;
      const listRect = list.getBoundingClientRect();
      const centers = items.map((li) => {
        const r = li.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      const first = centers[0];
      const last = centers[centers.length - 1];
      track.style.top = `${first - listRect.top}px`;
      track.style.height = `${Math.max(0, last - first)}px`;
      const trigger = window.innerHeight * 0.65;
      const raw = reduced || last <= first ? 1 : Math.min(1, Math.max(0, (trigger - first) / (last - first)));
      const p = raw > 0.995 ? 1 : raw < 0.005 ? 0 : raw;
      fill.style.transform = `scaleY(${p})`;
      circles.forEach((c, i) => {
        c.dataset.lit = reduced || trigger >= centers[i] - 2 ? "true" : "false";
      });
      list.dataset.stepsProgress = p.toFixed(3);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
    kick();
    const t1 = window.setTimeout(kick, 120);
    const t2 = window.setTimeout(kick, 600);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [lang]);
  const choosePkg = (i) => { setForm((f) => ({ ...f, pkg: i })); setErrors((x) => ({ ...x, pkg: undefined })); };
  const waLink = `${WA}?text=${encodeURIComponent(s.waMessage(form.name.trim(), form.phone.trim(), form.pkg == null ? null : s.packages[form.pkg].name, form.msg.trim()))}`;
  return (<>
    <Header absolute />
    <main id="main">
    <div className="relative mx-auto max-w-[1100px] overflow-x-clip px-4 py-12 sm:px-6 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "Abdallah Ayman — Web Development", areaServed: "EG", url: "https://portfolio-tau-coral-97.vercel.app/services" }) }} />
      <p data-reveal="fade" className="relative font-mono text-xs tracking-widest text-[#d98a68]">{s.eyebrow}</p>
      <h1 data-reveal="left" data-reveal-delay="80" className="h1 relative mt-4">{s.h1}</h1>
      <p data-reveal="up" data-reveal-delay="170" className="body-copy relative mt-4">{s.lede}</p>
      <div data-reveal="pop" data-reveal-delay="260" className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={waLink} target="_blank" rel="noreferrer" style={{ "--button-fill": "#f1e8db" }} className="fill-button inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-[#d98a68] px-7 py-3.5 sm:w-auto font-semibold text-[#1c1712] shadow-[0_4px_18px_-7px_rgba(217,138,104,0.186)]"><FillLabel>{s.startWhatsapp}</FillLabel></a>
        <a href="#packages" style={{ "--button-fill": "#d98a68" }} className="fill-button inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#333333] bg-[#161616] px-7 py-3.5 sm:w-auto font-semibold"><FillLabel>{s.seePackages}</FillLabel></a>
      </div>

      <section id="packages" className="mt-[var(--space-section)] scroll-mt-[68px]">
        <h2 data-reveal="left" className="h2">{s.packagesTitle}</h2>
        <p data-reveal="fade" className="body-copy mt-2">{s.packagesNote}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {s.packages.map((p, i) => (
            <div key={p.name} data-reveal="tilt" data-reveal-delay={i * 140} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
            <article
              onClick={() => { choosePkg(i); document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); }} className={`group premium-card relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_11px_25px_-12px_rgba(217,138,104,0.112)] motion-reduce:transition-none ${i === 1 ? "border-[#d98a68] bg-gradient-to-b from-[#d98a68]/[0.14] via-[#d98a68]/[0.05] to-transparent shadow-[0_9px_25px_-14px_rgba(217,138,104,0.161)] md:-translate-y-3 md:hover:-translate-y-5" : "border-[#333333] bg-[#161616]"}`}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#d98a68] to-[#eec2ab] transition-transform duration-500 ease-out group-hover:scale-x-100 rtl:origin-right motion-reduce:transition-none" />
              {i === 1 && <span className="absolute -top-0 start-6 rounded-b-2xl bg-[#d98a68] px-3 py-1.5 text-xs font-bold text-[#1c1712] shadow-[0_4px_12px_-5px_rgba(217,138,104,0.223)]">{s.mostRequested}</span>}
              <h3 className={`text-2xl font-bold ${i === 1 ? "mt-4" : ""}`}>{p.name}</h3>
              <p className="font-mono text-xs opacity-60" dir={lang === "ar" ? "rtl" : "ltr"}>{p.sub}</p>
              <p className="mt-4 font-semibold text-[#d98a68]">{s.delivery}: {p.days}</p>
              <ul className="mt-4 flex-1 space-y-2.5">{p.feats.map((f, fi) => <li key={f} data-reveal="fade" data-reveal-delay={120 + fi * 70} className="flex gap-2.5"><span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d98a68]/15 text-[11px] font-bold text-[#d98a68] transition-colors duration-300 group-hover:bg-[#d98a68] group-hover:text-[#1c1712]">✓</span><span>{f}</span></li>)}</ul>
              <button onClick={() => { choosePkg(i); document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); }} className={`mt-6 w-full cursor-pointer rounded-full py-3 font-semibold transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${i === 1 ? "bg-[#d98a68] text-[#1c1712] shadow-[0_5px_16px_-7px_rgba(217,138,104,0.211)] hover:bg-[#e29b7b]" : "border border-[#333333] bg-[#222222] hover:border-[#d98a68] hover:bg-[#d98a68] hover:text-[#1c1712]"}`}>{s.orderPackage}</button>
            </article>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-[var(--space-section)]">
        <h2 data-reveal="left" className="h2">{s.workTitle}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {s.work.map(([title, d, img, href], i) => (
            <div key={title} data-reveal="tilt" data-reveal-delay={i * 140}>
              <a href={href} target="_blank" rel="noreferrer" className="group premium-card block h-full overflow-hidden rounded-3xl border border-[#333333] bg-[#161616] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_13px_28px_-14px_rgba(217,138,104,0.124)] motion-reduce:transition-none">
                <span className="card-shine relative block overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={title} className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span aria-hidden="true" className="absolute bottom-4 end-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#d98a68] text-lg font-bold text-[#1c1712] opacity-0 shadow-[0_5px_16px_-6px_rgba(217,138,104,0.235)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none">↗</span>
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

      <section ref={processRef} className="mt-[var(--space-section)]">
        <h2 data-reveal="left" className="h2">{s.howTitle}</h2>
        <div className="relative mt-10">
          {/* Connecting line (desktop): the orange progress draws itself
              across the steps as they reveal, left-to-right / right-to-left in RTL. */}
          <span aria-hidden="true" className="absolute inset-x-10 top-12 hidden h-px bg-[#333333] lg:block" />
          <span
            aria-hidden="true"
            className={`absolute inset-x-10 top-12 hidden h-[2px] origin-left bg-gradient-to-r from-[#d98a68] via-[#e29b7b] to-[#eec2ab] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] rtl:origin-right motion-reduce:transition-none lg:block ${processIn ? "scale-x-100" : "scale-x-0"}`}
          />
          <ol ref={stepsRef} className="relative grid gap-5 max-sm:gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {/* Mobile timeline rail: vertical line beside every card, on the
                inline-start side (left in EN, right in AR). #333 track,
                accent fill scrubbed to scroll in the effect above. */}
            <span ref={stepsTrackRef} aria-hidden="true" className="absolute start-[17px] top-0 h-full w-[2px] bg-[#333333] sm:hidden">
              <span ref={stepsFillRef} className="steps-fill block h-full w-full origin-top bg-gradient-to-b from-[#d98a68] via-[#e29b7b] to-[#eec2ab]" style={{ transform: "scaleY(0)" }} />
            </span>
            {s.steps.map(([title, d], i) => (
              <li key={title} data-reveal="up" data-reveal-delay={i * 180} className="relative max-sm:ps-[52px]">
                {/* Numbered circle on the mobile line, beside the card. */}
                <span data-step-circle data-lit="false" aria-hidden="true" className="step-circle absolute start-0 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full font-mono text-sm font-bold max-sm:flex">
                  {i + 1}
                </span>
                <div className="group premium-card relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#333333] bg-[#161616] p-6 pt-5 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_11px_24px_-13px_rgba(217,138,104,0.136)] motion-reduce:transition-none">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d98a68]/50 bg-[#222222] font-mono text-2xl font-bold text-[#d98a68] shadow-[0_0_0_6px_rgba(0,0,0,0.9)] transition-[background-color,color,transform] duration-500 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:bg-[#d98a68] group-hover:text-[#1c1712] motion-reduce:transition-none max-sm:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative mt-5 font-bold max-sm:mt-0">{title}</h3>
                  <p className="body-copy relative mt-2 flex-1">{d}</p>
                  <span aria-hidden="true" className="relative mt-5 h-[3px] w-8 rounded-full bg-gradient-to-r from-[#d98a68] to-[#eec2ab] transition-[width] duration-500 group-hover:w-full motion-reduce:transition-none" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-[var(--space-section)]">
        <h2 data-reveal="left" className="h2">{s.faqTitle}</h2>
        <div className="mt-8 space-y-3">
          {s.faqs.map(([q, a], i) => {
            const open = openFaq === i;
            return (
              <div key={q} data-reveal="up" data-reveal-delay={i * 90} className="premium-card rounded-2xl border border-[#333333] bg-[#161616] p-5 transition-[border-color,box-shadow] duration-500 hover:border-[#d98a68]/60">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 text-start font-semibold"
                >
                  <span>{q}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-5 w-5 shrink-0 text-[#d98a68] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className={`pt-3 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none ${open ? "translate-y-0 opacity-70" : "-translate-y-1 opacity-0"}`}>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="contact-form" data-reveal="scale" className="relative mt-[var(--space-section)] scroll-mt-6 overflow-hidden rounded-[2rem] border border-[#333333] bg-[#111111] p-7 shadow-[0_18px_45px_-30px_rgba(217,138,104,0.136)] sm:p-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#d98a68] to-transparent" />
        <h2 data-reveal="left" className="h2">{s.formTitle}</h2>
        <form noValidate className="mt-9 grid gap-6 sm:grid-cols-2" onSubmit={(e) => {
            e.preventDefault();
            const errs = {};
            if (form.name.trim().length < 2) errs.name = s.formErrors.name;
            if (!/^\+?[0-9 ]{8,16}$/.test(form.phone.trim()) || form.phone.replace(/\D/g, "").length < 10) errs.phone = s.formErrors.phone;
            if (form.pkg == null) errs.pkg = s.formErrors.pkg;
            setErrors(errs);
            if (errs.name || errs.phone || errs.pkg) { document.getElementById(errs.name ? "field-name" : errs.phone ? "field-phone" : "field-package-0")?.focus(); return; }
            if (sendingRef.current) return;
            sendingRef.current = true;
            setSending(true);
            window.open(waLink, "_blank");
            window.setTimeout(() => { sendingRef.current = false; setSending(false); }, 2000);
          }}>
          <label data-reveal="up" data-reveal-delay="0" className="block text-sm font-semibold tracking-wide">{s.fullName}<input id="field-name" name="name" maxLength={80} required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors((x) => ({ ...x, name: undefined })); }} className={`mt-2.5 min-h-14 w-full rounded-2xl border bg-[#1f1f1f] px-5 py-4 text-[#f1e8db] placeholder:text-[#a59788] outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:border-[#d98a68] focus:bg-[#262626] focus:shadow-[0_0_0_4px_rgba(217,138,104,0.099)] ${errors.name ? "border-[#e8a183]" : "border-[#333333]"}`} placeholder={s.namePlaceholder} />{errors.name && <span id="error-name" role="alert" className="mt-2 block text-sm font-normal text-[#e8a183]">{errors.name}</span>}</label>
          <label data-reveal="up" data-reveal-delay="110" className="block text-sm font-semibold tracking-wide">{s.whatsappNumber}<input id="field-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" pattern="\+?[0-9 ]{8,16}" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "error-phone" : undefined} value={form.phone} onChange={(e) => { setForm({ ...form, phone: e.target.value }); setErrors((x) => ({ ...x, phone: undefined })); }} className={`mt-2.5 min-h-14 w-full rounded-2xl border bg-[#1f1f1f] px-5 py-4 text-left text-[#f1e8db] placeholder:text-[#a59788] outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:border-[#d98a68] focus:bg-[#262626] focus:shadow-[0_0_0_4px_rgba(217,138,104,0.099)] ${errors.phone ? "border-[#e8a183]" : "border-[#333333]"}`} placeholder="+20 ..." />{errors.phone && <span id="error-phone" role="alert" className="mt-2 block text-sm font-normal text-[#e8a183]">{errors.phone}</span>}</label>
          <fieldset data-reveal="up" data-reveal-delay="220" className="sm:col-span-2">
            <legend className="text-sm font-semibold tracking-wide">{s.packageLabel}</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={s.packageLabel} aria-invalid={!!errors.pkg} aria-describedby={errors.pkg ? "error-package" : undefined}>
              {s.packages.map((p, i) => (
                <button key={p.name} id={`field-package-${i}`} type="button" name="package" role="radio" aria-checked={form.pkg === i} onClick={() => choosePkg(i)}
                  className={`group premium-card relative min-h-32 overflow-hidden rounded-2xl border p-5 text-start transition-[border-color,box-shadow,background-color,transform] duration-400 ${form.pkg === i ? "border-[#d98a68] bg-[#d98a68]/[0.12] shadow-[0_9px_22px_-12px_rgba(217,138,104,0.198)]" : "border-[#333333] bg-[#1a1a1a] hover:border-[#d98a68]/60"}`}>
                  <span aria-hidden="true" className={`absolute end-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold transition-colors duration-300 ${form.pkg === i ? "border-[#d98a68] bg-[#d98a68] text-[#1c1712]" : "border-[#333333] bg-[#222222] text-transparent group-hover:border-[#d98a68]"}`}>✓</span>
                  <span className="block pe-8 font-bold">{p.name}</span>
                  <span className="mt-1 block text-sm opacity-60">{p.sub}</span>
                  <span className="mt-3 block text-sm font-semibold text-[#d98a68]">{s.delivery}: {p.days}</span>
                </button>
              ))}
            </div>
            {errors.pkg && <span id="error-package" role="alert" className="mt-2 block text-sm font-normal text-[#e8a183]">{errors.pkg}</span>}
          </fieldset>
          <label data-reveal="up" data-reveal-delay="330" className="block text-sm font-semibold tracking-wide sm:col-span-2">{s.projectDetails}<textarea id="field-details" name="details" maxLength={1000} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} rows={4} className="mt-2.5 min-h-32 w-full rounded-2xl border border-[#333333] bg-[#1f1f1f] px-5 py-4 text-[#f1e8db] placeholder:text-[#a59788] outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:border-[#d98a68] focus:bg-[#262626] focus:shadow-[0_0_0_4px_rgba(217,138,104,0.099),0_7px_20px_-12px_rgba(217,138,104,0.149)] resize-y" placeholder={s.detailsPlaceholder} /></label>
          <button type="submit" disabled={sending} aria-disabled={sending} data-reveal="pop" data-reveal-delay="460" style={{ "--button-fill": "#f1e8db" }} className="fill-button inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d98a68] py-4 text-base font-bold text-[#1c1712] shadow-[0_8px_22px_-8px_rgba(217,138,104,0.223)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none sm:col-span-2"><FillLabel>{s.sendWhatsapp}</FillLabel></button>
        </form>
      </section>
      <p data-reveal="fade" className="mt-10 text-center opacity-60"><Link href={prefix || "/"} className="underline">{s.backHome}</Link></p>
    </div>
    </main>
    <Footer />
    </>
  );
}
