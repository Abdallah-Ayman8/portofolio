"use client";
import Link from "next/link";
import NavMenu from "./NavMenu";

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
