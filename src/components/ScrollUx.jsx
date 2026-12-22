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

  // Velocity-aware scroll-scrubbed reveal. Each element has a target
  // progress from its viewport position (so scrolling up reverses and
  // scrolling down replays), and the displayed progress chases that
  // target at a rate set by scroll velocity: a slow scroll eases in
  // gently, a fast flick catches up almost instantly. When scrolling
  // stops the chase always settles exactly on the target (opacity 1
  // in view, footer included), so nothing rests faded.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal", "js-scrub");
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const ease = (v) => v * v * (3 - 2 * v);
    let els = [];
    const shown = new WeakMap(); // el -> displayed progress
    const collect = () => { els = [...document.querySelectorAll("[data-reveal]")]; };
    collect();
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0; // px per second, smoothed
    let primed = false;
    let lastScrollAt = 0; // last frame the scroll position actually changed

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(64, Math.max(1, now - lastT));
      const y = window.scrollY;
      const instant = ((y - lastY) / dt) * 1000;
      if (y !== lastY) lastScrollAt = now;
      lastY = y;
      lastT = now;
      // Smooth velocity, and let it decay to 0 when scrolling stops.
      velocity += (instant - velocity) * (Math.abs(instant) > Math.abs(velocity) ? 0.55 : 0.18);
      if (Math.abs(velocity) < 4) velocity = 0;
      const speed = Math.min(1, Math.abs(velocity) / 2400); // 0 slow .. 1 fast flick
      document.documentElement.dataset.scrollVelocity = String(Math.round(velocity));
      // Resting: no scroll movement for a beat. Anything on screen then
      // settles to opacity 1 wherever it sits (contact chips, footer,
      // WhatsApp button) instead of resting at its scrub position.
      // While scrolling, the scrub/reverse/velocity behaviour is unchanged.
      const resting = now - lastScrollAt > 160;
      // Chase rate per 60fps frame: ~0.10 crawling, ~0.62 flicking;
      // at rest a firmer rate so the settle to 1 always completes.
      const base = resting ? Math.max(0.22, 0.10 + 0.52 * speed) : 0.10 + 0.52 * speed;

      const vh = window.innerHeight;
      const rtl = document.documentElement.dir === "rtl";
      const mobile = window.innerWidth < 900;
      const atBottom = y + vh >= document.documentElement.scrollHeight - 2;
      let unsettled = false;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        // Per-component timing: data-reveal-delay (ms) shifts this
        // element's own enter/exit window, so siblings stagger one by
        // one in both scroll directions; data-reveal-speed scales how
        // fast it chases (still velocity-aware); data-reveal-distance
        // scales travel. Resting still forces opacity 1 on screen.
        const delayPx = Math.min(190, Math.max(0, parseFloat(el.dataset.revealDelay) || 0) * 0.22);
        const speedMul = Math.min(1.6, Math.max(0.45, parseFloat(el.dataset.revealSpeed) || 1));
        const alpha = 1 - Math.pow(1 - Math.min(0.85, base * speedMul), dt / 16.7);
        let target;
        if (r.bottom < -60 || r.top > vh + 60) target = 0;
        else {
          // Enter: top travels 94% -> 70% of viewport height, finished
          // well before mid-screen. Exit: bottom travels 36% -> 4%.
          // Elements already in the exit zone at scroll 0 (hero name)
          // rest fully in: exit starts at their own resting bottom.
          const enter = clamp01((vh * 0.94 - delayPx - r.top) / (vh * 0.24));
          const restingBottom = r.bottom + y;
          const exitStart = Math.min(vh * 0.36, restingBottom);
          const exit = clamp01((r.bottom - delayPx * 0.45 - vh * 0.04) / Math.max(1, exitStart - vh * 0.04));
          const onScreen = r.top < vh && r.bottom > 0;
          target = (atBottom || resting) && onScreen ? 1 : ease(Math.min(enter, exit));
          // Keep frames coming until the resting settle can apply, even
          // if the chase already reached a faded scrub target.
          if (!resting && onScreen && target < 1) unsettled = true;
        }
        let p = shown.get(el);
        if (p === undefined || !primed) p = target; // first paint: no lag, hero aligned
        else if (Math.abs(target - p) < 0.0015) p = target;
        else { p += (target - p) * alpha; unsettled = true; }
        shown.set(el, p);
        const key = p.toFixed(3);
        if (el.dataset.scrubP === key) continue;
        el.dataset.scrubP = key;
        const kind = el.dataset.reveal || "";
        const d = 1 - p;
        const dist = Math.min(2, Math.max(0.3, parseFloat(el.dataset.revealDistance) || 1));
        const ty = (mobile ? 20 : 30) * dist;
        let transform;
        if (kind === "left") transform = `translate3d(${(rtl ? 1 : -1) * 38 * dist * d}px, ${14 * d}px, 0)`;
        else if (kind === "right") transform = `translate3d(${(rtl ? -1 : 1) * 38 * dist * d}px, ${14 * d}px, 0)`;
        else if (kind === "scale") transform = `translate3d(0, ${24 * dist * d}px, 0) scale(${0.96 + 0.04 * p})`;
        else if (kind === "pop") transform = `translate3d(0, ${16 * dist * d}px, 0) scale(${0.9 + 0.1 * p})`;
        else if (kind === "tilt") transform = `perspective(900px) rotateX(${(7 * d).toFixed(2)}deg) translate3d(0, ${26 * dist * d}px, 0)`;
        else if (kind === "line") transform = `scaleX(${p})`;
        else if (kind === "fade") transform = `translate3d(0, ${12 * dist * d}px, 0)`;
        else transform = `translate3d(0, ${ty * d}px, 0)`;
        el.style.opacity = String(p);
        el.style.transform = p >= 1 ? "none" : transform;
        el.style.filter = !mobile && p > 0 && p < 1 ? `blur(${(3 * d).toFixed(2)}px)` : "none";
        el.classList.toggle("is-in", p > 0.5);
      }
      primed = true;
      // Keep animating while scrolling or while the chase settles.
      if (unsettled || velocity !== 0) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };
    let restTimer = 0;
    const onScrollKick = () => {
      kick();
      // Re-check after scrolling stops so on-screen elements settle to 1.
      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(kick, 220);
    };
    kick();
    const t1 = window.setTimeout(() => { collect(); kick(); }, 300);
    window.addEventListener("scroll", onScrollKick, { passive: true });
    window.addEventListener("resize", kick);
    const mo = new MutationObserver(() => { collect(); kick(); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", onScrollKick);
      window.removeEventListener("resize", kick);
      window.clearTimeout(restTimer);
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      delete document.documentElement.dataset.scrollVelocity;
    };
  }, [pathname, lang]);

  // Velocity-aware parallax for decorative [data-parallax] layers:
  // same chase as the reveal, so fast scrolling moves them quickly
  // and slow scrolling drifts them, reversing exactly on scroll up.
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
      const speed = Math.min(1, Math.abs(velocity) / 2400);
      const alpha = 1 - Math.pow(1 - (0.10 + 0.52 * speed), dt / 16.7);
      const vh = window.innerHeight;
      let unsettled = false;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const factor = Math.min(0.14, Math.abs(parseFloat(el.dataset.parallax) || 0.06));
        const target = Math.max(-30, Math.min(30, (vh / 2 - (r.top + r.height / 2)) * factor));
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
