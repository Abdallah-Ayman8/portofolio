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
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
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

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!els.length || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Safety: never leave anything hidden.
    const t = window.setTimeout(() => {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
    }, 4000);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Scroll progress: faint full-width track is always visible so 0%
          at the top reads clearly; orange fill grows 0 -> 100 anchored
          at inline-start (left in EN, right in AR/RTL). */}
      <div
        aria-hidden="true"
        data-scroll-track="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[4px] w-full bg-[#ff6a2b]/[0.18]"
      >
        <div
          ref={barRef}
          className="absolute top-0 h-full min-w-0 bg-gradient-to-r from-[#ff6a2b] via-[#ff8a4d] to-[#ffb38f] shadow-[0_0_12px_rgba(255,106,43,0.8)] rtl:bg-gradient-to-l"
          style={{ width: "0%", minWidth: 0, insetInlineStart: 0, transition: "none" }}
        />
      </div>
      <button
        type="button"
        onClick={toTop}
        aria-label={lang === "ar" ? "العودة للأعلى" : "Back to top"}
        className={`fixed bottom-5 end-5 z-[60] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#ff6a2b]/60 bg-[#171310]/90 text-lg text-[#ff6a2b] shadow-[0_16px_40px_-12px_rgba(255,106,43,0.7)] backdrop-blur transition-[opacity,transform,background-color,color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1 hover:bg-[#ff6a2b] hover:text-white motion-reduce:transition-none ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        ↑
      </button>
    </>
  );
}
