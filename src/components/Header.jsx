"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const items = [
  ["Home", "/"], ["Work", "/#work"], ["About", "/#about"], ["Contact", "/#contact"],
  ["Services", "/services"], ["CV", "/cv"],
  ["PRIME STEP", "/work/primestep"], ["RecipeLab", "/work/recipelab"], ["Bookify", "/work/bookify"],
];
export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, []);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" aria-label="All pages menu"
        className="mono-label flex min-h-11 min-w-11 items-center justify-center gap-1 px-2 transition-colors hover:text-[#ff6a2b]">
        <span className="relative block h-4 w-6" aria-hidden="true">
          <span className={`absolute left-0 top-[3px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[11px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div role="menu" className={`absolute right-0 top-full z-50 mt-2 w-[min(16rem,calc(100vw-2rem))] origin-top-right rounded-2xl border border-[#2b2521] bg-[#171310] p-2 shadow-2xl transition-all duration-300 ease-out ${open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0"}`}>
        {items.map(([label, href], i) => (
          <Link key={href} href={href} role="menuitem" onClick={() => setOpen(false)}
            className="block rounded-xl px-4 py-2.5 text-sm transition-all duration-200 hover:bg-[#241d18] hover:text-[#ff6a2b]"
            style={{ transitionDelay: open ? `${i * 25}ms` : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(4px)" }}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}


const link =
  "mono-label min-h-11 items-center transition-colors hover:text-[#ff6a2b]";

export default function Header({ absolute = false, hideCv = false }) {
  const root = absolute ? "/" : "";
  return (
    <header id="top" className="border-b border-[#2b2521]">
      <div className="shell flex items-center justify-between gap-6 py-2.5 sm:py-5">
        <a
          href={`${root}#top`}
          className="flex shrink-0 items-baseline gap-2.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
        >
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-[-.01em]">
            Abdallah Ayman
          </span>
          <span className="mono-label hidden text-[11px] lg:inline">
            / front-end developer
          </span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-4 sm:gap-5 lg:gap-[26px]">
          <a className={`${link} hidden sm:flex`} href={`${root}#work`}>
            Work
          </a>
          <a className={`${link} hidden sm:flex`} href={`${root}#about`}>
            About
          </a>
          <a className={`${link} hidden sm:flex`} href={`${root}#contact`}>
            Contact
          </a>
          <Link className={`${link} hidden sm:flex`} href="/services">
            Services
          </Link>
          {!hideCv && (
            <Link className={`${link} hidden whitespace-nowrap sm:flex`} href="/cv">
              Show CV
            </Link>
          )}
          <a
            className={`${link} flex gap-2 whitespace-nowrap text-[#f4eee6]`}
            href={`${root}#contact`}
            aria-label="Open to work"
          >
            <span
              aria-hidden="true"
              className="block size-1.5 rounded-full bg-[#ff6a2b]"
            />
            <span className="hidden min-[380px]:inline">Open to work</span>
          </a>
        <NavMenu /></nav>
      </div>
    </header>
  );
}
