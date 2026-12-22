"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./Lang";

const items = [
  ["home", "/"], ["work", "/#work"], ["about", "/#about"], ["contact", "/#contact"],
  ["services", "/services"], ["cv", "/cv"],
  ["PRIME STEP", "/work/primestep"], ["RecipeLab", "/work/recipelab"], ["Bookify", "/work/bookify"],
];
function NavMenu() {
  const { t, prefix } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, []);
  const hrefFor = (href) => (href === "/" ? prefix || "/" : `${prefix}${href}`);
  return (
    <div ref={ref} className="relative lg:hidden">
      {open && (
        <button type="button" aria-hidden="true" tabIndex={-1} onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 cursor-pointer bg-[rgba(28,23,18,0.72)] lg:hidden" />
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" aria-label={t.nav.menu}
        className="mono-label flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1 px-2 transition-colors hover:text-[#d98a68]">
        <span className="relative block h-4 w-6" aria-hidden="true">
          <span className={`absolute left-0 top-[3px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[11px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div role="menu" aria-hidden={!open} inert={!open ? true : undefined} className={`fixed inset-x-3 top-[72px] z-50 w-auto origin-top rounded-2xl border border-[#4a3e34] bg-[#241d17] p-2 shadow-lg transition-all duration-300 ease-out sm:top-[80px] ${open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0"}`}>
        {items.map(([label, href], i) => (
          <Link key={href} href={hrefFor(href)} role="menuitem" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}
            className="block rounded-xl px-4 py-2.5 text-sm transition-all duration-200 hover:bg-[#2c241c] hover:text-[#d98a68]"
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
  const root = prefix;
  return (
    <header id="top" className="border-b border-[#4a3e34]">
      <div className="shell flex items-center justify-between gap-6 py-2.5 sm:py-5">
        <a
          href={root || "/"}
          className="flex shrink-0 items-baseline gap-2.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
        >
          <span className={`whitespace-nowrap text-[15px] font-semibold ${lang === "ar" ? "arabic-name text-[16px]" : "tracking-[-.01em]"}`}>
            {t.name}
          </span>
          <span className="mono-label hidden text-[11px] lg:inline">
            {t.roleSlash}
          </span>
        </a>
        <nav aria-label={t.nav.mainNav} className="flex items-center gap-2 sm:gap-5 lg:gap-[26px]">
          <a className={`${link} hidden lg:flex`} href={`${root}/#work`}>
            {t.nav.work}
          </a>
          <a className={`${link} hidden lg:flex`} href={`${root}/#about`}>
            {t.nav.about}
          </a>
          <a className={`${link} hidden lg:flex`} href={`${root}/#contact`}>
            {t.nav.contact}
          </a>
          <Link className={`${link} hidden lg:flex`} href={`${root}/services`}>
            {t.nav.services}
          </Link>
          {!hideCv && (
            <Link className={`${link} hidden whitespace-nowrap lg:flex`} href={`${root}/cv`}>
              {t.nav.showCv}
            </Link>
          )}
          <a
            className={`${link} flex gap-2 whitespace-nowrap text-[#f1e8db]`}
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
        <NavMenu /></nav>
      </div>
    </header>
  );
}
