"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useLang } from "../../components/Lang";

const WA = "https://wa.me/201278699198";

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


// Numbered group header for the approved form design: circle turns accent
// with a check when the group is complete.
function GroupHead({ n, label, done }) {
  return (
    <div className="flex items-center gap-2">
      <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-[background-color,border-color,color] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${done ? "border-[#d98a68] bg-[#d98a68] text-[#1c1712]" : "border-[#333333] bg-[#222222] text-[#b5a898]"}`}>{done ? "✓" : n}</span>
      <span className="text-[13px] font-bold">{label}</span>
    </div>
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
  const stepsRef = useRef(null);
  const stepsTrackRef = useRef(null);
  const stepsFillRef = useRef(null);
  const stepsPinRef = useRef(null);
  const stepsDeskFillRef = useRef(null);
  const stepsDeskTrackRef = useRef(null);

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
    // Card expansion (approved video, 2026-12-22): cards rest as ONE
    // stacked card — desktop on the language side (left EN / right AR,
    // the first grid cell), mobile at the top — and expand respectively
    // WITH SCROLLING, scrubbed to the same progress as the line fill:
    // each card arrives in its own fifth of the scroll, and scrolling
    // back up contracts them in reverse to the start card. Layout
    // height is reserved, so nothing jumps; transform/opacity only.
    const side = lang === "ar" ? -1 : 1;
    const easeOut = (t) => 1 - Math.pow(1 - t, 5); // ~cubic-bezier(0.22,1,0.36,1)
    const applyExpand = (items, p, mobile) => {
      if (!items.length) return;
      const first = items[0];
      items.forEach((li, i) => {
        if (reduced || p >= 1) {
          li.style.transform = "";
          li.style.opacity = "";
          li.style.zIndex = "";
          const circle = li.querySelector("[data-step-circle]");
          if (circle) circle.style.opacity = "";
          return;
        }
        const t = Math.min(1, Math.max(0, p * items.length - i));
        const e = easeOut(t);
        const dx = (mobile ? 0 : first.offsetLeft - li.offsetLeft) + side * 7 * i;
        const dy = first.offsetTop - li.offsetTop - 4 * i;
        li.style.transform = `translate3d(${(dx * (1 - e)).toFixed(1)}px, ${(dy * (1 - e)).toFixed(1)}px, 0)`;
        li.style.opacity = i === 0 ? "1" : String(0.25 + 0.75 * e);
        // Mobile numbered circles ride with their card; fade each in as
        // its card arrives so the top stack shows only circle 1.
        const circle = li.querySelector("[data-step-circle]");
        if (circle) circle.style.opacity = mobile ? String(i === 0 ? 1 : e) : "";
        li.style.zIndex = String(items.length - i);
      });
      list.dataset.expandProgress = p.toFixed(3);
    };
    const clearExpand = (items) => items.forEach((li) => {
      li.style.transform = "";
      li.style.opacity = "";
      li.style.zIndex = "";
    });
    let raf = 0;
    const update = () => {
      raf = 0;
      // Laptop (lg+): the section is pinned by a tall sticky wrapper, so
      // the page visually stops while native scrolling drives the
      // horizontal line 0 -> 5; scrolling up reverses it 5 -> 0, and
      // only then does the page continue. Native scroll throughout:
      // keyboard, trackpad, scrollbar and anchors all keep working.
      if (window.innerWidth >= 1024) {
        const pin = stepsPinRef.current;
        const deskFill = stepsDeskFillRef.current;
        if (!pin || !deskFill) return;
        const badges = [...document.querySelectorAll("[data-step-desk-circle]")];
        const cards = [...list.querySelectorAll("[data-step-card]")];
        const rect = pin.getBoundingClientRect();
        const range = rect.height - window.innerHeight;
        const raw = reduced || range <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / range));
        const p = raw > 0.995 ? 1 : raw < 0.005 ? 0 : raw;
        deskFill.style.transform = `translateY(-50%) scaleX(${p})`;
        // Light each circle exactly when the fill tip reaches its centre
        // (the timeline row sits above the cards; measure its track).
        const trackRect = stepsDeskTrackRef.current?.getBoundingClientRect();
        if (!trackRect) return;
        const lineStart = trackRect.left;
        const lineWidth = Math.max(1, trackRect.width);
        const rtl = document.documentElement.dir === "rtl";
        badges.forEach((b, i) => {
          const r = b.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const at = rtl ? (lineStart + lineWidth - cx) / lineWidth : (cx - lineStart) / lineWidth;
          const lit = reduced || p >= at - 0.001;
          b.dataset.lit = lit ? "true" : "false";
          if (cards[i]) cards[i].dataset.lit = lit ? "true" : "false";
        });
        list.dataset.stepsProgress = p.toFixed(3);
        applyExpand([...list.querySelectorAll(":scope > li")], p, false);
        return;
      }
      if (window.innerWidth >= 640) {
        // Tablet keeps the current design; clear any laptop lit state.
        document.querySelectorAll("[data-step-badge], [data-step-desk-circle], [data-step-card]").forEach((el) => { el.dataset.lit = "false"; });
        clearExpand([...list.querySelectorAll(":scope > li")]);
        return;
      }
      const items = [...list.querySelectorAll(":scope > li")];
      const circles = [...list.querySelectorAll("[data-step-circle]")];
      if (!items.length) return;
      const listRect = list.getBoundingClientRect();
      // Layout centres (offsetTop), not bounding rects: the expansion
      // transform moves cards, but the rail/progress follow the final
      // arranged places respectively.
      const centers = items.map((li) => listRect.top + li.offsetTop + li.offsetHeight / 2);
      const first = centers[0];
      const last = centers[centers.length - 1];
      track.style.top = `${items[0].offsetTop + items[0].offsetHeight / 2}px`;
      track.style.height = `${Math.max(0, last - first)}px`;
      const trigger = window.innerHeight * 0.65;
      const raw = reduced || last <= first ? 1 : Math.min(1, Math.max(0, (trigger - first) / (last - first)));
      const p = raw > 0.995 ? 1 : raw < 0.005 ? 0 : raw;
      fill.style.transform = `scaleY(${p})`;
      circles.forEach((c, i) => {
        c.dataset.lit = reduced || trigger >= centers[i] - 2 ? "true" : "false";
      });
      list.dataset.stepsProgress = p.toFixed(3);
      applyExpand(items, p, true);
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
  // Clicking the selected package again deselects it (approved video);
  // deselecting never shows an error — that only appears on submit.
  const togglePkg = (i) => { setForm((f) => ({ ...f, pkg: f.pkg === i ? null : i })); setErrors((x) => ({ ...x, pkg: undefined })); };
  const waLink = `${WA}?text=${encodeURIComponent(s.waMessage(form.name.trim(), form.phone.trim(), form.pkg == null ? null : s.packages[form.pkg].name, form.msg.trim()))}`;
  const nameOk = form.name.trim().length >= 2;
  const phoneOk = /^\+?[0-9 ]{8,16}$/.test(form.phone.trim()) && form.phone.replace(/\D/g, "").length >= 10;
  const detailsOk = form.msg.trim().length > 0;
  const groupDone = [nameOk && phoneOk, form.pkg != null, detailsOk];
  const groupProgress = [(nameOk ? 0.5 : 0) + (phoneOk ? 0.5 : 0), form.pkg != null ? 1 : 0, detailsOk ? 1 : 0];
  const formReady = nameOk && phoneOk && form.pkg != null;
  const previewMsg = s.waMessage(form.name.trim(), form.phone.trim(), form.pkg == null ? null : s.packages[form.pkg].name, form.msg.trim());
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
              <a href={href} target="_blank" rel="noreferrer" className="group premium-card block h-full overflow-hidden rounded-3xl border border-[#333333] bg-[#161616] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_13px_28px_-14px_rgba(217,138,104,0.124)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a68] focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none">
                <span className="card-shine relative block overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={title} className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  {/* Always-visible "Visit site" pill (approved video,
                      2026-12-22): dark glass label + accent arrow circle
                      at the image's bottom-end corner (bottom-right EN,
                      bottom-left AR). Hover fills it accent and slides
                      the arrow out; RTL flips side and arrow direction. */}
                  <span data-visit-pill className="absolute bottom-4 end-4 flex h-[46px] min-w-[148px] items-center justify-between gap-2.5 rounded-full border border-[#333333] bg-[#111111]/90 py-[7px] ps-4 pe-[7px] text-sm font-semibold text-[#f1e8db] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.8)] backdrop-blur transition-[background-color,border-color,color,transform] duration-300 ease-out group-hover:border-[#d98a68] group-hover:bg-[#d98a68] group-hover:text-[#1c1712] group-focus-visible:border-[#d98a68] group-focus-visible:bg-[#d98a68] group-focus-visible:text-[#1c1712] group-active:scale-95 motion-reduce:transition-none motion-reduce:group-active:scale-100">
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

      <section className="mt-[var(--space-section)]">
        {/* Laptop: tall wrapper + sticky inner pins the section while
            scrolling drives the horizontal line through all 5 steps;
            the page continues only after it finishes (and reverses
            fully on the way back up). No pin under reduced motion. */}
        <div ref={stepsPinRef} data-steps-pin className="lg:h-[240vh] motion-reduce:lg:h-auto">
        <div className="lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16 motion-reduce:lg:static motion-reduce:lg:min-h-0">
        <h2 data-reveal="left" className="h2">{s.howTitle}</h2>
        <div className="relative mt-10">
          {/* Laptop timeline ABOVE the cards (Abdallah, 2026-12-22):
              horizontal #333 track + numbered circles 1-5 in their own
              row, each circle centred over its card, accent fill scrubbed
              to the pinned scroll, left-to-right EN / right-to-left AR.
              The track spans first-to-last circle centres: with 5 columns
              and 20px gaps each centre sits at 10% - 8px from its edge. */}
          <div aria-hidden="true" className="relative mb-8 hidden lg:block">
            <span ref={stepsDeskTrackRef} className="absolute inset-x-[calc(10%-8px)] top-1/2 h-[2px] -translate-y-1/2 bg-[#333333]" />
            <span
              ref={stepsDeskFillRef}
              className="steps-desk-fill absolute inset-x-[calc(10%-8px)] top-1/2 h-[2px] -translate-y-1/2 origin-left bg-gradient-to-r from-[#d98a68] via-[#e29b7b] to-[#eec2ab] rtl:origin-right"
              style={{ transform: "translateY(-50%) scaleX(0)" }}
            />
            <div className="relative grid grid-cols-5 gap-5">
              {s.steps.map((_, i) => (
                <span key={i} className="flex justify-center">
                  <span data-step-desk-circle data-lit="false" className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#d98a68]/50 bg-[#222222] font-mono text-2xl font-bold text-[#d98a68] shadow-[0_0_0_6px_rgba(0,0,0,0.9)] transition-[background-color,color,border-color] duration-500 data-[lit=true]:border-[#d98a68] data-[lit=true]:bg-[#d98a68] data-[lit=true]:text-[#1c1712] motion-reduce:border-[#d98a68] motion-reduce:bg-[#d98a68] motion-reduce:text-[#1c1712] motion-reduce:transition-none">
                    {i + 1}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <ol ref={stepsRef} className="relative grid gap-5 max-sm:gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {/* Mobile timeline rail: vertical line beside every card, on the
                inline-start side (left in EN, right in AR). #333 track,
                accent fill scrubbed to scroll in the effect above. */}
            <span ref={stepsTrackRef} aria-hidden="true" className="absolute start-[17px] top-0 h-full w-[2px] bg-[#333333] sm:hidden">
              <span ref={stepsFillRef} className="steps-fill block h-full w-full origin-top bg-gradient-to-b from-[#d98a68] via-[#e29b7b] to-[#eec2ab]" style={{ transform: "scaleY(0)" }} />
            </span>
            {s.steps.map(([title, d], i) => (
              <li key={title} data-expand-card={i} className="relative max-sm:ps-[52px]">
                {/* Numbered circle on the mobile line, beside the card. */}
                <span data-step-circle data-lit="false" aria-hidden="true" className="absolute start-0 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#333333] bg-[#161616] font-mono text-sm font-bold text-[#b5a898] transition-colors duration-350 max-sm:flex data-[lit=true]:border-[#d98a68] data-[lit=true]:bg-[#d98a68] data-[lit=true]:text-[#1c1712] motion-reduce:border-[#d98a68] motion-reduce:bg-[#d98a68] motion-reduce:text-[#1c1712] motion-reduce:transition-none">
                  {i + 1}
                </span>
                <div data-step-card data-lit="false" className="group premium-card relative lg:data-[lit=true]:border-[#d98a68]/70 flex h-full flex-col overflow-hidden rounded-3xl border border-[#333333] bg-[#161616] p-6 pt-5 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-2 hover:border-[#d98a68]/70 hover:shadow-[0_11px_24px_-13px_rgba(217,138,104,0.136)] motion-reduce:transition-none">
                  {/* Tablet only: square 01 badge as before. On laptop the
                      numbered circles live in the timeline row above the
                      cards; on mobile beside each card. */}
                  <span data-step-badge aria-hidden="true" className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d98a68]/50 bg-[#222222] font-mono text-2xl font-bold text-[#d98a68] shadow-[0_0_0_6px_rgba(0,0,0,0.9)] transition-[background-color,color,transform] duration-500 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:bg-[#d98a68] group-hover:text-[#1c1712] motion-reduce:transition-none max-sm:hidden lg:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative mt-5 font-bold max-sm:mt-0 lg:mt-0">{title}</h3>
                  <p className="body-copy relative mt-2 flex-1">{d}</p>
                  <span aria-hidden="true" className="relative mt-5 h-[3px] w-8 rounded-full bg-gradient-to-r from-[#d98a68] to-[#eec2ab] transition-[width] duration-500 group-hover:w-full motion-reduce:transition-none" />
                </div>
              </li>
            ))}
          </ol>
        </div>
        </div>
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

      <section id="contact-form" data-reveal="scale" className="relative mt-[var(--space-section)] scroll-mt-6 rounded-3xl border border-[#333333] bg-[#101010] p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#d98a68]">{s.eyebrow}</p>
            <h2 data-reveal="left" className="h2 mt-1">{s.formTitle}</h2>
          </div>
          {/* Progress segments: one per group, filling in accent as each
              group completes (approved form design). Beside the title on
              laptop so the panel stays short; full width on phone. */}
          <div aria-hidden="true" className="flex w-full gap-1.5 sm:w-52 sm:pb-2">
          {groupProgress.map((v, i) => (
            <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#333333]">
              <span className="block h-full origin-left rounded-full bg-[#d98a68] transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] rtl:origin-right motion-reduce:transition-none" style={{ transform: `scaleX(${v})` }} />
            </span>
            ))}
          </div>
        </div>
        <form noValidate className="mt-5" onSubmit={(e) => {
            e.preventDefault();
            const errs = {};
            if (!nameOk) errs.name = s.formErrors.name;
            if (!phoneOk) errs.phone = s.formErrors.phone;
            if (form.pkg == null) errs.pkg = s.formErrors.pkg;
            setErrors(errs);
            if (errs.name || errs.phone || errs.pkg) { document.getElementById(errs.name ? "field-name" : errs.phone ? "field-phone" : "field-package-0")?.focus(); return; }
            if (sendingRef.current) return;
            sendingRef.current = true;
            setSending(true);
            window.open(waLink, "_blank");
            window.setTimeout(() => { sendingRef.current = false; setSending(false); }, 2000);
          }}>
          <GroupHead n={1} label={s.groupDetails} done={groupDone[0]} />
          <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-4">
            <div>
              <label htmlFor="field-name" className="block text-[13px] font-semibold">{s.fullName}</label>
              <input id="field-name" name="name" maxLength={80} required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors((x) => ({ ...x, name: undefined })); }} className={`mt-1.5 min-h-11 w-full rounded-xl border-2 bg-[#1f1f1f] px-3.5 py-2.5 text-[#f1e8db] placeholder:text-[#a59788] outline-none transition-[border-color,background-color] duration-300 focus:border-[#d98a68] focus:bg-[#262626] motion-reduce:transition-none ${errors.name ? "border-[#ff8a75]" : "border-[#333333]"}`} placeholder={s.namePlaceholder} />
              {errors.name && <span id="error-name" role="alert" className="mt-1.5 block text-[13px] text-[#ff8a75]">{errors.name}</span>}
            </div>
            <div>
              <label htmlFor="field-phone" className="block text-[13px] font-semibold">{s.whatsappNumber}</label>
              <input id="field-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" pattern="\+?[0-9 ]{8,16}" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "error-phone" : undefined} value={form.phone} onChange={(e) => { setForm({ ...form, phone: e.target.value }); setErrors((x) => ({ ...x, phone: undefined })); }} className={`mt-1.5 min-h-11 w-full rounded-xl border-2 bg-[#1f1f1f] px-3.5 py-2.5 text-left text-[#f1e8db] placeholder:text-[#a59788] outline-none transition-[border-color,background-color] duration-300 focus:border-[#d98a68] focus:bg-[#262626] motion-reduce:transition-none ${errors.phone ? "border-[#ff8a75]" : "border-[#333333]"}`} placeholder="+20 ..." />
              {errors.phone && <span id="error-phone" role="alert" className="mt-1.5 block text-[13px] text-[#ff8a75]">{errors.phone}</span>}
            </div>
          </div>

          <fieldset className="mt-5">
            <legend className="sr-only">{s.packageLabel}</legend>
            <GroupHead n={2} label={s.packageLabel} done={groupDone[1]} />
            <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3" role="radiogroup" aria-label={s.packageLabel} aria-invalid={!!errors.pkg} aria-describedby={errors.pkg ? "error-package" : undefined}>
              {s.packages.map((p, i) => (
                <button key={p.name} id={`field-package-${i}`} type="button" name="package" role="radio" aria-checked={form.pkg === i} onClick={() => togglePkg(i)}
                  onKeyDown={(e) => { const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (d) { e.preventDefault(); const n = (i + d + s.packages.length) % s.packages.length; choosePkg(n); document.getElementById(`field-package-${n}`)?.focus(); } }}
                  className={`relative flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-start transition-[translate,scale,border-color,background-color,box-shadow,opacity] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d98a68] motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:scale-100 ${form.pkg === i ? "z-10 -translate-y-2 scale-[1.015] border-[#d98a68] bg-[#261e1a] shadow-[0_14px_28px_rgba(217,138,104,0.20)]" : `border-[#333333] bg-[#161616] hover:border-[#d98a68]/60 ${form.pkg != null ? "opacity-90" : ""}`}`}>
                  <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-[background-color,border-color,color] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${form.pkg === i ? "border-[#d98a68] bg-[#d98a68] text-[#1c1712]" : "border-[#333333] bg-[#222222] text-transparent"}`}><span className={`transition-[opacity,scale] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${form.pkg === i ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>✓</span></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold leading-tight">{p.name}</span>
                    <span className="mt-0.5 block text-[13px] leading-tight opacity-60">{p.days}</span>
                  </span>
                  {i === 1 && <span className="shrink-0 rounded-full bg-[#d98a68] px-2 py-0.5 text-[10px] font-bold leading-tight text-[#1c1712]">{s.mostRequested}</span>}
                </button>
              ))}
            </div>
            {errors.pkg && <span id="error-package" role="alert" className="mt-1.5 block text-[13px] text-[#ff8a75]">{errors.pkg}</span>}
          </fieldset>

          <div className="mt-5">
            <GroupHead n={3} label={s.groupProject} done={groupDone[2]} />
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <label htmlFor="field-details" className="text-[13px] font-semibold">{s.projectDetails} <span id="details-hint" className="font-normal opacity-50">· {s.detailsHint}</span></label>
              <span aria-hidden="true" dir="ltr" className="shrink-0 whitespace-nowrap text-xs opacity-50">{form.msg.length} / 500</span>
            </div>
            <textarea id="field-details" name="details" maxLength={500} aria-describedby="details-hint" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} rows={2} className="mt-1.5 min-h-[68px] w-full resize-y rounded-xl border-2 border-[#333333] bg-[#1f1f1f] px-3.5 py-2.5 text-[#f1e8db] placeholder:text-[#a59788] outline-none transition-[border-color,background-color] duration-300 focus:border-[#d98a68] focus:bg-[#262626] motion-reduce:transition-none" placeholder={s.detailsPlaceholder} />
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_300px] lg:items-stretch">
          {detailsOk && (
            <div className="rounded-xl border border-[#333333] border-s-[3px] border-s-[#d98a68] bg-[#141414] px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#d98a68]">{s.previewLabel}</p>
              <p className="mt-1 line-clamp-2 text-[13px] leading-snug opacity-90">{previewMsg}</p>
            </div>
          )}

          <div className={detailsOk ? "" : "lg:col-start-2"}>
          <button type="submit" disabled={sending} aria-disabled={sending} className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 py-3 text-base font-bold transition-[background-color,border-color,color] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d98a68] motion-reduce:transition-none ${formReady ? "border-[#d98a68] bg-[#d98a68] text-[#1c1712] hover:bg-[#e29b7b]" : "border-[#333333] bg-[#222222] text-[#f1e8db] hover:border-[#d98a68]/60"}`}>
            {formReady && <span aria-hidden="true">✓</span>}{s.sendWhatsapp}
          </button>
          <p aria-live="polite" className={`mt-1.5 text-center text-[13px] leading-5 text-[#d98a68] transition-opacity duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${formReady ? "opacity-100" : "opacity-0"}`}>{formReady ? s.readyToSend : "\u00a0"}</p>
          </div>
          </div>
        </form>
      </section>
      <p data-reveal="fade" className="mt-10 text-center opacity-60"><Link href={prefix || "/"} className="underline">{s.backHome}</Link></p>
    </div>
    </main>
    <Footer />
    </>
  );
}
