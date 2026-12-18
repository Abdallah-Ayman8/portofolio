import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";

const action =
  "mono-label inline-flex min-h-11 items-center text-[#ff6a2b] transition-colors hover:text-[#f4eee6]";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <title>Page not found | Abdallah Ayman</title>
      <Header absolute />
      <main className="shell flex-1 pt-[52px] sm:pt-[82px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div>
            <p className="mono-label">404</p>
            <h1 className="mt-3 text-[clamp(2.1rem,5.6vw,4.6rem)] font-semibold leading-[.98] tracking-[-.045em]">
              This page isn&apos;t here<span className="text-[#ff6a2b]">.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.6] text-[#a89a90] sm:text-[18px]">
              The link may be old, or the address mistyped. The work and the
              contact details are still where they were.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link className={action} href="/#work">
                See the work ↗
              </Link>
              <Link className={action} href="/#contact">
                Contact ↗
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-[#2b2521]" />
      </main>
      <Footer />
    </div>
  );
}
