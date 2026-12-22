"use client";

import { useLang } from "./Lang";
export default function Footer() {
  const { t, prefix } = useLang();
  return (
    <footer className="shell mt-11 border-t border-[#333333] sm:mt-14">
      <div className="flex flex-col gap-1.5 py-4 pb-10 sm:flex-row sm:justify-between sm:gap-4">
        <span data-reveal="fade" className="mono-label text-[11px]">
          {t.footer.left}
        </span>
        <span data-reveal="fade" data-reveal-delay="140" className="mono-label flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
          <span>{t.footer.right}</span>
          <a href={`${prefix}/privacy`} className="underline-offset-4 transition-colors hover:text-[#d98a68] hover:underline">{t.footer.privacy}</a>
          <a href={`${prefix}/terms`} className="underline-offset-4 transition-colors hover:text-[#d98a68] hover:underline">{t.footer.terms}</a>
        </span>
      </div>
    </footer>
  );
}
