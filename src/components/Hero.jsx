import { ArrowUpRight, Download } from "lucide-react";
import Header from "./Header";

const contactEmail = "abdallahayman.dev@gmail.com";
const button = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffb38f] sm:gap-2 sm:px-5";

export default function Hero() {
  return (
    <section id="top" className="relative isolate bg-[#30120b] bg-[radial-gradient(ellipse_at_83%_12%,#e75a25_0%,#a23513_23%,#41170d_57%,#0b0b0a_100%)]">
      <Header />
      <div className="mx-auto grid w-[min(100%-40px,1080px)] items-center gap-12 pb-14 pt-28 sm:pb-20 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_auto] lg:pb-24 lg:pt-40">
        <div>
          <h1 className="max-w-[820px] text-[clamp(2.55rem,6.5vw,5.15rem)] font-semibold leading-[.99] tracking-[-.065em]">
            Abdallah Ayman,<br className="hidden sm:block" />{" "}
            <em className="font-normal text-[#ffcab0]">Junior Front-End Developer</em>
          </h1>
          <p className="mt-5 max-w-[520px] font-[family-name:var(--font-geist-sans)] text-[15px] leading-relaxed text-[#f1ded7] sm:text-base">
            I&apos;m a second-year Computer Science student at SHA Academy. I build web apps with React, Next.js and Tailwind CSS.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5 font-[family-name:var(--font-geist-sans)] sm:gap-3">
            <a className={`${button} bg-[#f1eee8] text-[#191715] hover:bg-[#ffcab0]`} href="#work">
              View projects <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            {/* TODO: add the approved CV PDF at public/cv.pdf before publishing. */}
            <a className={`${button} border border-[#efb49b] text-[#fff6f0] hover:bg-white/10`} href="/cv.pdf" download="Abdallah Ayman Frontend.pdf">
              Download CV <Download aria-hidden="true" size={16} />
            </a>
            <a className="inline-flex min-h-11 items-center whitespace-nowrap text-sm text-[#ffe0d2] underline decoration-[#efb49b] underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffb38f] sm:ml-1" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </div>
        </div>
        <div aria-hidden="true" className="relative hidden size-48 place-items-center overflow-hidden rounded-2xl border border-[#ffc2a766] bg-[radial-gradient(circle_at_40%_25%,#823517,#1a0b06_76%)] font-serif text-7xl italic tracking-[-.11em] text-[#ffd2b8] shadow-[0_20px_55px_#12060088] before:absolute before:inset-4 before:-skew-y-6 before:rounded-xl before:border before:border-[#ffb38f44] lg:grid xl:size-56">
          AA
        </div>
      </div>
    </section>
  );
}
