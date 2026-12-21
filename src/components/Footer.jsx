"use client";

import { useLang } from "./Lang";
export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="shell mt-11 border-t border-[#4a3e34] sm:mt-14">
      <div className="flex flex-col gap-1.5 py-4 pb-10 sm:flex-row sm:justify-between sm:gap-4">
        <span data-reveal="fade" className="mono-label text-[11px]">
          {t.footer.left}
        </span>
        <span data-reveal="fade" className="mono-label text-[11px]">
          {t.footer.right}
        </span>
      </div>
    </footer>
  );
}
