"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang } from "./Lang";
import Footer from "./Footer";
import Header from "./Header";

const action =
  "mono-label inline-flex min-h-11 items-center text-[#d98a68] transition-colors hover:text-[#f1e8db]";

export default function NotFoundContent() {
  const { lang, t, prefix } = useLang();
  useEffect(() => {
    const title = lang === "ar" ? "الصفحة غير موجودة | عبدالله أيمن" : "Page not found | Abdallah Ayman";
    document.title = title;
    const id = window.setTimeout(() => { document.title = title; }, 300);
    return () => window.clearTimeout(id);
  }, [lang]);
  return (
    <div className="flex min-h-[100svh] flex-col">
      <Header absolute />
      <main id="main" className="shell flex-1 pt-[52px] sm:pt-[82px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div>
            <p data-reveal="fade" className="mono-label">404</p>
            <h1 data-reveal="left" className="h1 mt-3">
              {t.notFound.title}<span className="text-[#d98a68]">.</span>
            </h1>
            <p data-reveal="up" className="mt-6 max-w-[46ch] text-[16px] leading-[1.6] text-[#b5a898] sm:text-[18px]">
              {t.notFound.text}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link className={action} aria-label={t.notFound.seeWork} href={`${prefix}/#work`}>
                {t.notFound.seeWork} ↗
              </Link>
              <Link className={action} aria-label={t.notFound.contact} href={`${prefix}/#contact`}>
                {t.notFound.contact} ↗
              </Link>
            </div>
          </div>
        </div>
        <div data-reveal="line" className="mt-14 border-t border-[#4a3e34]" />
      </main>
      <Footer />
    </div>
  );
}
