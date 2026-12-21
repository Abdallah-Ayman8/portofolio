"use client";

import CardAction from "./CardAction";
import { useLang } from "./Lang";
import { availability } from "./portfolioData";

const cvButton =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#ece5db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]";



export default function Hero() {
  const { t } = useLang();
  const spec = t.hero.spec;
  const strip = t.hero.strip;
  return (
    <section
      id="about"
      className="scroll-mt-6 bg-[#16120f] bg-[radial-gradient(52%_100%_at_88%_-14%,rgba(122,70,48,.26),rgba(22,18,15,0)_68%)]"
    >
      <div className="shell pt-[52px] sm:pt-[82px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-y-0">
          <div>
            <h1 className="text-[clamp(2.1rem,5.6vw,4.6rem)] font-semibold leading-[.98] tracking-[-.045em]">
              Abdallah Ayman<span className="text-[#d97757]">.</span>
            </h1>
            <p className="mt-2.5 text-[17px] tracking-[-.012em] text-[#aa9f95] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
              {t.role}
            </p>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-[#aa9f95] sm:mt-7 sm:text-[18px]">
              {t.hero.intro}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <CardAction
                className={cvButton}
                href="/Abdallah-Ayman-CV.pdf?v=2"
                download="Abdallah Ayman | Front-End Developer.pdf"
              >
                {t.hero.downloadCv}<span aria-hidden="true"> ↓</span>
              </CardAction>
              <CardAction className={cvButton} href="/cv">
                {t.hero.showCv}<span aria-hidden="true"> →</span>
              </CardAction>
            </div>
          </div>

          <div className="lg:pt-2">
            <p className="text-[14.5px] leading-[1.6] text-[#aa9f95]">
              {t.hero.degree}
              {availability.graduating ? t.hero.graduating(availability.graduating) : ""}
              {t.hero.degreeTail}
            </p>
            <dl className="mt-4">
              {spec.map(([key, value]) => (
                <div
                  key={key}
                  className="grid grid-cols-[88px_minmax(0,1fr)] items-baseline gap-3 border-t border-[#342c26] py-2.5 font-[family-name:var(--font-mono)] text-[11.5px] leading-[1.5] last:border-b"
                >
                  <dt className="mono-label text-[10.5px]">{key}</dt>
                  <dd dir="auto">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-3.5 border-t border-[#342c26] py-6 sm:mt-11 sm:grid-cols-3 sm:gap-6 sm:py-4 sm:pb-8">
          {strip.map(([label, value]) => (
            <div key={label} className="text-[13.5px] text-[#aa9f95]">
              <span className="mono-label mb-1.5 block text-[10.5px]">
                {label}
              </span>
              {value}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
