"use client";

import CardAction from "./CardAction";
import { useLang } from "./Lang";
import { availability } from "./portfolioData";

const cvButton =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f1e8db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]";



export default function Hero() {
  const { t, prefix, lang } = useLang();
  const spec = t.hero.spec;
  const strip = t.hero.strip;
  return (
    <section
      id="about"
      className="relative overflow-hidden scroll-mt-6 bg-[#1c1712] bg-[radial-gradient(52%_100%_at_88%_-14%,rgba(140,92,66,.16),rgba(28,23,18,0)_68%)]"
    >
      <div aria-hidden="true" data-parallax="0.08" className="pointer-events-none absolute -top-28 end-[-12%] h-72 w-72 rounded-full bg-[#d98a68]/[0.09] blur-3xl sm:h-96 sm:w-96" />
      <div aria-hidden="true" data-parallax="0.05" className="pointer-events-none absolute bottom-[-20%] start-[-8%] h-64 w-64 rounded-full bg-[#f1e8db]/[0.05] blur-3xl" />
      <div className="shell relative pt-[44px] sm:pt-[82px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-y-0">
          <div>
            <h1 data-reveal="left" className="h1 m-0 p-0 text-start">
              <span dir={lang === "ar" ? "rtl" : "ltr"} className={lang === "ar" ? "arabic-name" : undefined}>{t.name}<span className="text-[#d98a68]">.</span></span>
            </h1>
            <p data-reveal="up" data-reveal-delay="90" className="mt-2.5 text-[17px] tracking-[-.012em] text-[#b5a898] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
              {t.role}
            </p>
            <p data-reveal="up" data-reveal-delay="180" className="body-copy mt-6 sm:mt-7">
              {t.hero.intro}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span data-reveal="pop" data-reveal-delay="270" className="inline-flex"><CardAction
                className={cvButton}
                href="/Abdallah-Ayman-CV.pdf?v=2"
                download="Abdallah Ayman | Front-End Developer.pdf"
              >
                {t.hero.downloadCv}<span aria-hidden="true"> ↓</span>
              </CardAction></span>
              <span data-reveal="pop" data-reveal-delay="360" className="inline-flex"><CardAction className={cvButton} href={`${prefix}/cv`}>
                {t.hero.showCv}<span aria-hidden="true"> →</span>
              </CardAction></span>
            </div>
          </div>

          <div>
            <p data-reveal="right" data-reveal-delay="140" className="body-copy">
              {t.hero.degree}
              {availability.graduating ? t.hero.graduating(availability.graduating) : ""}
              {t.hero.degreeTail}
            </p>
            <dl className="mt-4">
              {spec.map(([key, value], i) => (
                <div
                  key={key}
                  data-reveal={i % 2 ? "left" : "right"} data-reveal-delay={240 + i * 130} data-reveal-speed={0.85 + i * 0.08} className="grid grid-cols-[88px_minmax(0,1fr)] items-baseline gap-3 border-t border-[#4a3e34] py-2.5 font-[family-name:var(--font-mono)] text-[13px] leading-[1.5] last:border-b"
                >
                  <dt data-reveal="fade" data-reveal-delay={300 + i * 130} className="mono-label text-[10.5px]">{key}</dt>
                  <dd data-reveal="up" data-reveal-delay={360 + i * 130} data-reveal-distance="0.6" dir="auto">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-3.5 border-t border-[#4a3e34] py-6 sm:mt-11 sm:grid-cols-3 sm:gap-6 sm:py-4 sm:pb-8">
          {strip.map(([label, value], i) => (
            <div key={label} data-reveal="tilt" data-reveal-delay={i * 140} className="text-[13.5px] text-[#b5a898]">
              <span data-reveal="fade" data-reveal-delay={70 + i * 140} className="mono-label mb-1.5 block text-[10.5px]">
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
