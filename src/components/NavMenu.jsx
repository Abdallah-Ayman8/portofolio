"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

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
        className="mono-label flex min-h-11 min-w-11 items-center justify-center gap-1 px-2 transition-colors hover:text-[#d97757]">
        <span className="relative block h-4 w-6" aria-hidden="true">
          <span className={`absolute left-0 top-[3px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[11px] block h-[2px] w-6 bg-current transition-all duration-300 ease-out ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div role="menu" className={`absolute right-0 top-full z-50 mt-2 w-[min(16rem,calc(100vw-2rem))] origin-top-right rounded-2xl border border-[#342c26] bg-[#1e1915] p-2 shadow-2xl transition-all duration-300 ease-out ${open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0"}`}>
        {items.map(([label, href], i) => (
          <Link key={href} href={href} role="menuitem" onClick={() => setOpen(false)}
            className="block rounded-xl px-4 py-2.5 text-sm transition-all duration-200 hover:bg-[#2a221c] hover:text-[#d97757]"
            style={{ transitionDelay: open ? `${i * 25}ms` : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(4px)" }}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
