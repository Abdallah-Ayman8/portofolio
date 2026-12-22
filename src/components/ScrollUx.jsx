"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./Lang";
import { usePathname } from "next/navigation";

// Scroll progress bar, back-to-top, and reveal-on-scroll for [data-reveal].
// All motion respects prefers-reduced-motion; reveal only arms when JS runs,
// so content is never hidden without it.
export default function ScrollUx() {
  const { lang } = useLang();
  const pathname = usePathname();
  const barRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  // Every new page starts at the top (hash links still land on their
  // section). Manual restoration stops the browser restoring a previous
  // page's bottom position onto the next page.
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const hash = window.location.hash;
    if (hash && hash !== "#top") {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      // Exactly 0 at the very top, exactly 100 at the very bottom.
      const pct = window.scrollY <= 0 ? 0 : max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (barRef.current) {
        barRef.current.style.width = `${pct >= 99.5 ? 100 : pct <= 0.5 ? 0 : pct}%`;
        barRef.current.dataset.progress = String(Math.round(pct));
      }
      setShowTop(window.scrollY > 600);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const t1 = window.setTimeout(update, 100);
    const t2 = window.setTimeout(update, 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);
    const ro = "ResizeObserver" in window ? new ResizeObserver(onScroll) : null;
    if (ro && document.body) ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
      if (ro) ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname, lang]);

  // Calm threshold reveal. Each [data-reveal] element animates ONCE
  // when it has significantly entered the viewport, and reverses only
  // after it has fully left — with a wide hysteresis band between the
  // two, so small scrolls change nothing and nothing on screen ever
  // sits faded or drifting. The motion itself is time-based (premium
  // ease, short travel, no blur), staggered per component via
  // data-reveal-delay; a fast flick only shortens the duration a
  // little. Scrolling up replays the same calm animation in reverse.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal", "js-scrub");
    let els = [];
    const state = new WeakMap(); // el -> { p, from, to, start, dur, inside }
    const collect = () => { els = [...document.querySelectorAll("[data-reveal]")]; };
    collect();
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0; // px/s, only to shorten duration on a fast flick

    const paint = (el, p) => {
      const key = p.toFixed(3);
      if (el.dataset.scrubP === key) return;
      el.dataset.scrubP = key;
      const rtl = document.documentElement.dir === "rtl";
      const mobile = window.innerWidth < 900;
      const kind = el.dataset.reveal || "";
      const d = 1 - p;
      const dist = Math.min(1.4, Math.max(0.3, parseFloat(el.dataset.revealDistance) || 1));
      const ty = (mobile ? 12 : 16) * dist;
      let transform;
      if (kind === "left") transform = `translate3d(${(rtl ? 1 : -1) * 18 * dist * d}px, ${6 * d}px, 0)`;
      else if (kind === "right") transform = `translate3d(${(rtl ? -1 : 1) * 18 * dist * d}px, ${6 * d}px, 0)`;
      else if (kind === "scale") transform = `translate3d(0, ${12 * dist * d}px, 0) scale(${0.985 + 0.015 * p})`;
      else if (kind === "pop") transform = `translate3d(0, ${8 * dist * d}px, 0) scale(${0.97 + 0.03 * p})`;
      else if (kind === "tilt") transform = `perspective(900px) rotateX(${(3 * d).toFixed(2)}deg) translate3d(0, ${12 * dist * d}px, 0)`;
      else if (kind === "line") transform = `scaleX(${p})`;
      else if (kind === "fade") transform = `translate3d(0, ${6 * dist * d}px, 0)`;
      else transform = `translate3d(0, ${ty * d}px, 0)`;
      el.style.opacity = String(p);
      el.style.transform = p >= 1 ? "none" : transform;
      el.style.filter = "none";
      el.classList.toggle("is-in", p > 0.5);
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(64, Math.max(1, now - lastT));
      const y = window.scrollY;
      const instant = ((y - lastY) / dt) * 1000;
      lastY = y;
      lastT = now;
      velocity += (instant - velocity) * 0.35;
      if (Math.abs(velocity) < 4) velocity = 0;
      document.documentElement.dataset.scrollVelocity = String(Math.round(velocity));

      const vh = window.innerHeight;
      let animating = false;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        // Enter only once well inside; leave only once fully out.
        // Between those lines the current state simply holds.
        const atBottom = y + vh >= document.documentElement.scrollHeight - 2;
        const entered = (r.top < vh * 0.94 && r.bottom > vh * 0.04) ||
          (atBottom && r.top < vh && r.bottom > 0);
        const left = r.bottom < vh * 0.01 || r.top > vh * 1.02;
        let s = state.get(el);
        if (!s) {
          // First sight: already on screen rests fully in (the page
          // entrance handles first paint), off screen rests out.
          s = { p: entered ? 1 : 0, from: entered ? 1 : 0, to: entered ? 1 : 0, start: 0, dur: 1, inside: entered };
          state.set(el, s);
          paint(el, s.p);
          continue;
        }
        if (entered && !s.inside) {
          s.inside = true;
          s.from = s.p;
          s.to = 1;
          const delay = Math.min(420, Math.max(0, parseFloat(el.dataset.revealDelay) || 0)) * 0.45;
          const speedMul = Math.min(1.6, Math.max(0.45, parseFloat(el.dataset.revealSpeed) || 1));
          s.dur = (Math.abs(velocity) > 1800 ? 440 : 600) / speedMul;
          s.start = now + delay;
        } else if (left && s.inside) {
          s.inside = false;
          s.from = s.p;
          s.to = 0;
          const delay = Math.min(420, Math.max(0, parseFloat(el.dataset.revealDelay) || 0)) * 0.35;
          s.dur = 520;
          s.start = now + delay;
        }
        if (s.p !== s.to || now < s.start + s.dur) {
          const t = Math.min(1, Math.max(0, (now - s.start) / s.dur));
          const eased = s.to === 1 ? 1 - Math.pow(1 - t, 3) : t * t * (3 - 2 * t);
          s.p = s.from + (s.to - s.from) * eased;
          if (t >= 1) s.p = s.to;
          else animating = true;
          paint(el, s.p);
        }
      }
      if (animating) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };
    kick();
    const t1 = window.setTimeout(() => { collect(); kick(); }, 300);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    const mo = new MutationObserver(() => { collect(); kick(); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      delete document.documentElement.dataset.scrollVelocity;
    };
  }, [pathname, lang]);

  // Calm parallax for decorative [data-parallax] layers: a slow,
  // heavily damped drift over a short range, so it never draws
  // the eye while scrolling.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll("[data-parallax]")];
    if (!els.length) return;
    const shown = new WeakMap();
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0;
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(64, Math.max(1, now - lastT));
      const y = window.scrollY;
      const instant = ((y - lastY) / dt) * 1000;
      lastY = y;
      lastT = now;
      velocity += (instant - velocity) * (Math.abs(instant) > Math.abs(velocity) ? 0.55 : 0.18);
      if (Math.abs(velocity) < 4) velocity = 0;
      const alpha = 1 - Math.pow(1 - 0.055, dt / 16.7);
      const vh = window.innerHeight;
      let unsettled = false;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const factor = Math.min(0.045, Math.abs(parseFloat(el.dataset.parallax) || 0.06));
        const target = Math.max(-14, Math.min(14, (vh / 2 - (r.top + r.height / 2)) * factor));
        let cur = shown.get(el);
        if (cur === undefined) cur = target;
        else if (Math.abs(target - cur) < 0.05) cur = target;
        else { cur += (target - cur) * alpha; unsettled = true; }
        shown.set(el, cur);
        el.style.transform = `translate3d(0, ${cur.toFixed(1)}px, 0)`;
      }
      if (unsettled || velocity !== 0) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => { window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
  }, [pathname, lang]);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Scroll progress: neutral hairline track (never tinted, so it
          cannot look like progress itself); calm solid fill is exactly
          0% wide at the top and grows to 100% at the bottom, anchored
          at inline-start (left in EN, right in AR/RTL). */}
      <div
        aria-hidden="true"
        data-scroll-track="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] w-full bg-white/[0.07]"
      >
        <div
          ref={barRef}
          data-scroll-fill="true"
          className="absolute top-0 h-full min-w-0 bg-[#d98a68]"
          style={{ width: "0%", minWidth: 0, insetInlineStart: 0, transition: "none" }}
        />
      </div>
      <button
        type="button"
        onClick={toTop}
        aria-label={lang === "ar" ? "العودة للأعلى" : "Back to top"}
        className={`fixed bottom-5 end-5 z-[60] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#d98a68]/60 bg-[#241d17]/90 text-lg text-[#d98a68] shadow-[0_7px_20px_-7px_rgba(217,138,104,0.173)] backdrop-blur transition-[opacity,transform,background-color,color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1 hover:bg-[#d98a68] hover:text-[#1c1712] motion-reduce:transition-none ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        ↑
      </button>
    </>
  );
}
