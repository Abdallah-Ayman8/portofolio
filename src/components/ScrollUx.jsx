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

  // Reveal animations run both ways: scrolling down into an element
  // animates it in to 100%; scrolling back past it reverses the
  // animation to its initial state, so scrolling down again replays it.
  // The exit direction is recorded so an element leaving at the top
  // hides upward (and one leaving at the bottom hides downward) —
  // hiding toward the edge it left through keeps the shifted box from
  // re-entering the viewport and flickering at the boundary.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-reveal");
    const timers = new WeakMap();
    // Stagger siblings in forward order entering, reverse order leaving;
    // an explicit data-reveal-delay wins. Delay clears after the run so
    // hover transitions are never delayed.
    const stagger = (el, entering) => {
      if (el.dataset.revealDelay) return Math.min(600, +el.dataset.revealDelay || 0);
      const sibs = [...(el.parentElement?.children || [])].filter((c) => c.hasAttribute?.("data-reveal"));
      const i = sibs.indexOf(el);
      if (i < 0 || sibs.length < 2) return 0;
      return Math.min(450, (entering ? i : sibs.length - 1 - i) * 90);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target;
          const delay = stagger(el, e.isIntersecting);
          el.style.transitionDelay = `${delay}ms`;
          clearTimeout(timers.get(el));
          timers.set(el, setTimeout(() => { el.style.transitionDelay = "0ms"; }, 900 + delay));
          if (e.isIntersecting) {
            el.classList.add("is-in");
          } else {
            el.dataset.revealFrom = e.boundingClientRect.bottom <= window.innerHeight * 0.09 ? "top" : "bottom";
            el.classList.remove("is-in");
          }
        });
      },
      // Inner band: elements start reversing while still partly visible
      // at the top edge (so scroll-up replay is seen, not off-screen),
      // and trigger just after entering at the bottom. Bottom margin is
      // small so footer/bottom-of-page items still reveal at page end.
      { threshold: 0, rootMargin: "-9% 0px -4% 0px" },
    );
    const seen = new WeakSet();
    const arm = (root) => root.querySelectorAll?.("[data-reveal]").forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    arm(document);
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => {
      if (n.nodeType === 1) { if (n.hasAttribute?.("data-reveal") && !seen.has(n)) { seen.add(n); io.observe(n); } arm(n); }
    })));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);

  // Subtle scroll-scrubbed parallax for decorative [data-parallax]
  // layers: position is a pure function of scroll, so it reverses
  // exactly on scroll up and replays on scroll down.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll("[data-parallax]")];
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const speed = Math.min(0.14, Math.abs(parseFloat(el.dataset.parallax) || 0.06));
        const y = Math.max(-30, Math.min(30, (vh / 2 - (r.top + r.height / 2)) * speed));
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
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
