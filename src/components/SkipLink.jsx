"use client";
import { useLang } from "./Lang";
export default function SkipLink() {
  const { lang } = useLang();
  return (
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#d98a68] focus:px-5 focus:py-3 focus:font-semibold focus:text-[#1c1712]">
      {lang === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
    </a>
  );
}
