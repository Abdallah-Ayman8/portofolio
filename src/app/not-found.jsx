"use client";

import Link from "next/link";
import { useLang } from "../components/Lang";
import Footer from "../components/Footer";
import Header from "../components/Header";

const action =
  "mono-label inline-flex min-h-11 items-center text-[#d97757] transition-colors hover:text-[#ece5db]";

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="flex min-h-[100svh] flex-col">
      <title>Page not found | Abdallah Ayman</title>
      <Header absolute />
      <main className="shell flex-1 pt-[52px] sm:pt-[82px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div>
            <p className="mono-label">404</p>
            <h1 className="mt-3 text-[clamp(2.1rem,5.6vw,4.6rem)] font-semibold leading-[.98] tracking-[-.045em]">
              {t.notFound.title}<span className="text-[#d97757]">.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.6] text-[#aa9f95] sm:text-[18px]">
              {t.notFound.text}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link className={action} href="/#work">
                {t.notFound.seeWork} ↗
              </Link>
              <Link className={action} href="/#contact">
                {t.notFound.contact} ↗
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-[#342c26]" />
      </main>
      <Footer />
    </div>
  );
}
