"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./Lang";
import { usePathname } from "next/navigation";

const items = [
  ["home", "/"], ["work", "/#work"], ["about", "/#about"], ["contact", "/#contact"],
  ["services", "/services"], ["cv", "/cv"],
  ["PRIME STEP", "/work/primestep"], ["RecipeLab", "/work/recipelab"], ["Bookify", "/work/bookify"],
];
function NavMenu({ open, setOpen }) {
  const { t, prefix } = useLang();
  const pathname = usePathname() || "/";
  const base = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, []);
  const hrefFor = (href) => (href === "/" ? prefix || "/" : `${prefix}${href}`);
  // No relative on the wrapper: the absolute menu panel must resolve
  // against the sticky header, so top-[calc(100%+8px)] is 8px below
  // the header and inset-x-3 spans its width.
  return (
    <div ref={ref} className="lg:hidden">
      {open && (
        <button type="button" aria-hidden="true" tabIndex={-1} onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 cursor-pointer bg-[rgba(28,23,18,0.72)] lg:hidden" />
      )}
      {/* relative + z-[60]: the toggle/close (✕) button stays above the
          z-40 scrim overlay and the z-50 menu panel while open, so it
          is never dimmed by the overlay and always clickable. */}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" aria-label={t.nav.menu}
        className="mono-label relative z-[60] flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1 px-2 transition-colors hover:text-[#d98a68]">
        <span className="relative block h-4 w-6" aria-hidden="true">
          <span className={`absolute left-0 top-[3px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[11px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div role="menu" aria-hidden={!open} inert={!open ? true : undefined} className={`absolute inset-x-3 top-[calc(100%+8px)] z-50 w-auto origin-top rounded-2xl border border-[#4a3e34] bg-[#241d17] p-2 shadow-lg transition-all duration-300 ease-out ${open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0"}`}>
        {items.map(([label, href], i) => (
          <Link key={href} href={hrefFor(href)} role="menuitem" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}
            aria-current={!href.includes("#") && base === href ? "page" : undefined}
            className="flex min-h-11 items-center rounded-xl px-4 py-3 text-sm transition-all duration-200 hover:bg-[#2c241c] hover:text-[#d98a68]"
            style={{ transitionDelay: open ? `${i * 25}ms` : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(4px)" }}>
            {t.nav[label] || label}
          </Link>
        ))}
      </div>
    </div>
  );
}


const link =
  "mono-label min-h-11 items-center transition-colors hover:text-[#d98a68]";

export default function Header({ absolute = false, hideCv = false }) {
  const { lang, setLang, t, prefix } = useLang();
  const pathname = usePathname() || "/";
  const base = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const root = prefix;
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  // Slide speed follows scroll speed: a fast flick hides/shows the
  // header in ~150ms, a slow scroll takes ~460ms.
  const [slideMs, setSlideMs] = useState(300);
  const focusWithin = useRef(false);
  const hoverWithin = useRef(false);
  const headerRef = useRef(null);
  // How the user last interacted. A tap fires synthetic mouseenter but
  // never mouseleave, so touch must never count as "hovering", and a
  // tap-focused button must not pin the header like keyboard focus does.
  const lastPointerType = useRef("");
  const keyboardModality = useRef(false);
  const menuOpenRef = useRef(false);
  menuOpenRef.current = menuOpen;
  const hideTimer = useRef(0);

  // Smart header: scrolling down slides it up/hides it; scrolling up
  // brings it back down; if the user then stops for ~1.2s it slides
  // up/hides again with the same animation. The auto-hide timer is
  // disabled while the dropdown menu is open, while the pointer is
  // over the header, or while focus is inside it — it only starts
  // once the menu closes / the pointer leaves. Near the top of the
  // page the header always stays.
  const clearHideTimer = () => {
    if (hideTimer.current) { window.clearTimeout(hideTimer.current); hideTimer.current = 0; }
  };
  // Drop stale hover/focus flags before trusting them: hover only
  // counts for a real mouse that is still over the header, focus only
  // while focus is actually inside it. This is what stops the timer
  // staying off forever after the dropdown was opened and closed.
  const revalidateGuards = () => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (hoverWithin.current && (!finePointer || !headerRef.current?.matches(":hover"))) {
      hoverWithin.current = false;
    }
    if (focusWithin.current && !headerRef.current?.contains(document.activeElement)) {
      focusWithin.current = false;
    }
  };
  const scheduleHide = () => {
    clearHideTimer();
    revalidateGuards();
    if (window.scrollY <= 80 || menuOpenRef.current || hoverWithin.current || focusWithin.current) return;
    hideTimer.current = window.setTimeout(() => {
      hideTimer.current = 0;
      revalidateGuards();
      if (window.scrollY > 80 && !menuOpenRef.current && !hoverWithin.current && !focusWithin.current) {
        setVisible(false);
      }
    }, 1200);
  };

  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0; // px per second, smoothed
    let accum = 0;
    let raf = 0;
    const update = () => {
      raf = 0;
      const now = performance.now();
      const dt = Math.min(120, Math.max(1, now - lastT));
      lastT = now;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      lastY = y;
      const instant = (delta / dt) * 1000;
      velocity += (instant - velocity) * (Math.abs(instant) > Math.abs(velocity) ? 0.55 : 0.2);
      const ms = Math.round(Math.max(150, Math.min(460, 460 - Math.abs(velocity) * 0.12)));
      setSlideMs((prev) => (Math.abs(prev - ms) >= 20 ? ms : prev));
      accum = delta === 0 ? accum : Math.sign(delta) === Math.sign(accum) ? accum + delta : delta;
      setScrolled(y > 8);
      revalidateGuards();
      if (y <= 80 || focusWithin.current || menuOpenRef.current) {
        setVisible(true);
        clearHideTimer();
      } else if (accum > 12 && y > 140) {
        setVisible(false);
        clearHideTimer();
      } else if (accum < -6) {
        setVisible(true);
        scheduleHide();
      } else {
        // Still moving (or just stopped): push the auto-hide out so it
        // only fires after ~1.2s of no scrolling.
        scheduleHide();
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onPointerDown = (e) => {
      lastPointerType.current = e.pointerType || "";
      keyboardModality.current = false;
      // Touching/scrolling the page itself ends any header hover/focus.
      if (!headerRef.current?.contains(e.target)) {
        hoverWithin.current = false;
        focusWithin.current = false;
      }
    };
    const onKeyDown = (e) => { if (e.key === "Tab") keyboardModality.current = true; };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
      if (raf) cancelAnimationFrame(raf);
      clearHideTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Menu just closed while scrolled down: start the auto-hide timer.
  // Reset the guards a tap leaves behind (synthetic hover with no
  // mouseleave, tap focus on the button) so the timer works normally
  // again instead of staying off until the next scroll down. A real
  // mouse still hovering, or keyboard focus, keeps pausing it.
  useEffect(() => {
    if (menuOpen) { setVisible(true); clearHideTimer(); }
    else {
      if (lastPointerType.current && lastPointerType.current !== "mouse") {
        hoverWithin.current = false;
      }
      if (!keyboardModality.current) {
        focusWithin.current = false;
        if (headerRef.current?.contains(document.activeElement)) {
          document.activeElement.blur();
        }
      }
      scheduleHide();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  const shown = visible || menuOpen;
  return (
    <header
      ref={headerRef}
      id="top"
      data-smart-header="true"
      data-header-visible={shown ? "true" : "false"}
      onFocus={(e) => { if (keyboardModality.current && e.target.matches?.(":focus-visible")) { focusWithin.current = true; setVisible(true); clearHideTimer(); } }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { focusWithin.current = false; scheduleHide(); } }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") { hoverWithin.current = true; clearHideTimer(); } }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") { hoverWithin.current = false; scheduleHide(); } }}
      data-slide-ms={slideMs}
      className={`sticky top-0 z-50 border-b border-[#4a3e34] bg-[#1c1712] transition-transform ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none ${scrolled && shown ? "shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)]" : ""}`}
      style={{ transform: shown ? "none" : "translateY(-100%)", transitionDuration: `${slideMs}ms` }}
    >
      <div className="shell flex items-center justify-between gap-3 py-2.5 min-[480px]:gap-6 sm:py-5">
        <a
          href={root || "/"}
          aria-current={base === "/" ? "page" : undefined}
          aria-hidden={menuOpen || undefined} tabIndex={menuOpen ? -1 : undefined} className={`flex shrink-0 items-baseline gap-2.5 py-2 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68] ${menuOpen ? "pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100" : ""}`}
        >
          <span className={`whitespace-nowrap text-[15px] font-semibold ${lang === "ar" ? "arabic-name text-[16px]" : "tracking-[-.01em]"}`}>
            {t.name}
          </span>
          <span className="mono-label hidden text-[11px] lg:inline">
            {t.roleSlash}
          </span>
        </a>
        <nav aria-label={t.nav.mainNav} className="flex items-center gap-1 min-[480px]:gap-2 sm:gap-5 lg:gap-[26px]">
          <a className={`${link} hidden lg:flex`} href={`${root}/#work`}>
            {t.nav.work}
          </a>
          <a className={`${link} hidden lg:flex`} href={`${root}/#about`}>
            {t.nav.about}
          </a>
          <a className={`${link} hidden lg:flex`} href={`${root}/#contact`}>
            {t.nav.contact}
          </a>
          <Link className={`${link} hidden lg:flex`} href={`${root}/services`} aria-current={base === "/services" ? "page" : undefined}>
            {t.nav.services}
          </Link>
          {!hideCv && (
            <Link className={`${link} hidden whitespace-nowrap lg:flex`} href={`${root}/cv`} aria-current={base === "/cv" ? "page" : undefined}>
              {t.nav.showCv}
            </Link>
          )}
          <a
            className={`${link} hidden gap-2 whitespace-nowrap text-[#f1e8db] min-[480px]:flex`}
            href={`${root}/#contact`}
            aria-label={t.nav.openToWork}
          >
            <span
              aria-hidden="true"
              className="hidden size-1.5 rounded-full bg-[#d98a68] min-[560px]:block"
            />
            <span className="text-[10px] min-[560px]:text-[11px]">{t.nav.openToWork}</span>
          </a>
        <span className="mono-label flex min-h-11 items-center gap-1" dir="ltr" role="group" aria-label="Language">
            <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={`min-h-11 cursor-pointer px-1 transition-colors hover:text-[#d98a68] ${lang === "en" ? "text-[#d98a68]" : ""}`}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" onClick={() => setLang("ar")} aria-pressed={lang === "ar"} className={`min-h-11 cursor-pointer px-1 transition-colors hover:text-[#d98a68] ${lang === "ar" ? "text-[#d98a68]" : ""}`}>عربي</button>
          </span>
        <NavMenu open={menuOpen} setOpen={setMenuOpen} /></nav>
      </div>
    </header>
  );
}
