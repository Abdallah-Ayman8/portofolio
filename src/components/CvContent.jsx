"use client";

import Link from "next/link";
import { useLang } from "./Lang";
import CardAction from "./CardAction";
import Footer from "./Footer";
import Header from "./Header";
import { projects } from "./portfolioData";


const downloadButton =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f1e8db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]";



const contact = [
  ["email", "abdallahayman.dev@gmail.com", "mailto:abdallahayman.dev@gmail.com"],
  ["phone", "+20 127 869 9198", "tel:+201278699198"],
  ["GitHub", "github.com/Abdallah-Ayman8", "https://github.com/Abdallah-Ayman8/"],
  [
    "LinkedIn",
    "linkedin.com/in/abdallah-ayman-727811280",
    "https://www.linkedin.com/in/abdallah-ayman-727811280/",
  ],
];

function Section({ title, note, children, delay = 0 }) {
  return (
    <section data-reveal="up" data-reveal-delay={delay} className="mt-9 border-t border-[#333333] pt-[18px] sm:mt-11 sm:pt-[22px]">
      <div className="flex items-baseline justify-between gap-5">
        <h2 data-reveal="left" data-reveal-delay={delay + 60} className="text-[15px] font-semibold tracking-[-.01em]">{title}</h2>
        {note ? <p className="mono-label text-[10.5px]">{note}</p> : null}
      </div>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

export default function CvContent() {
  const { t, prefix, lang } = useLang();
  const skills = t.cv.skillRows;
  const projectLines = t.cv.projectLines;
  return (
    <>
      <Header absolute hideCv />
      <main id="main" className="cv-page">
        <div className="shell pt-[34px] sm:pt-[52px]">
          <h1 data-reveal="left" className="h1">
            <span dir={lang === "ar" ? "rtl" : "ltr"} className={lang === "ar" ? "arabic-name" : undefined}>{t.name}<span className="text-[#d98a68]">.</span></span>
          </h1>
          <p data-reveal="up" className="mt-2.5 text-[17px] tracking-[-.012em] text-[#b5a898] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
            {t.role}
          </p>

          <div data-reveal="fade" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            {contact.map(([label, value, href], i) => (
              <a
                key={label}
                href={href}
                data-reveal="fade" data-reveal-delay={i * 90} dir="ltr" className="mono-label inline-flex min-h-11 items-center text-[#cdbfb2] transition-colors hover:text-[#d98a68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
              >
                {value}
              </a>
            ))}
          </div>

          <div data-reveal="up" className="mt-2 flex flex-wrap items-center gap-2.5">
            <CardAction
              className={downloadButton}
              href="/Abdallah-Ayman-CV.pdf?v=2"
              download="Abdallah Ayman | Front-End Developer.pdf"
            >
              {t.cv.downloadPdf}<span aria-hidden="true"> ↓</span>
            </CardAction>
            <p className="mono-note print-hide max-w-[36ch] text-[11.5px]">
              {t.cv.downloadNote}
            </p>
          </div>

          <Section delay={0} title={t.cv.profile}>
            <p className="body-copy">
              {t.cv.profileText}
            </p>
          </Section>

          <Section delay={70} title={t.cv.education}>
            <p className="text-[15.5px] font-semibold">{t.cv.degree}</p>
            <p className="body-copy mt-1">
              SHA Academy{" "}
              <span className="text-[11px] tracking-[.02em] text-[#a59788]">
                {t.cv.inProgress}
              </span>
            </p>
          </Section>

          <Section delay={140} title={t.cv.skills}>
            <dl className="grid grid-cols-1 gap-y-2.5 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-x-8">
              {skills.map(([label, value], i) => (
                <div
                  key={label}
                  data-reveal="right" data-reveal-delay={i * 110} className="grid grid-cols-1 sm:col-span-2 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-x-8"
                >
                  <dt className="mono-label text-[10.5px]">{label}</dt>
                  <dd dir="auto" className="body-copy mt-1 sm:mt-0">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section delay={210} title={t.cv.experience} note="2026">
            <p className="text-[15.5px] font-semibold">
              {t.cv.jobTitle}
            </p>
            <ul className="body-copy mt-2 space-y-1.5">
              <li className="flex gap-2.5">
                <span aria-hidden="true" className="text-[#a59788]">
                  •
                </span>
                {t.cv.jobBullet}
              </li>
            </ul>
          </Section>

          <Section delay={280} title={t.cv.projects}>
            <ul className="space-y-6">
              {projects.map((project, i) => (
                <li key={project.slug} data-reveal="up" data-reveal-delay={i * 130}>
                  <Link
                    href={`${prefix}/work/${project.slug}`}
                    className="-my-2.5 inline-flex min-h-11 items-center py-2.5 text-[15.5px] font-semibold transition-colors hover:text-[#d98a68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
                  >
                    {project.title}
                  </Link>
                  <p className="mono-label mt-1 text-[10.5px]">
                    <span dir="ltr">{project.stack}</span> · {t.cv.liveOnVercel} ·{" "}
                    <a
                      className="-my-1.5 inline-block py-1.5 text-[#d98a68] underline-offset-4 hover:underline"
                      href={project.demoUrl}
                    >
                      {t.cv.liveDemo} ↗
                    </a>
                    {project.sourceUrl ? (
                      <>
                        {" · "}
                        <a
                          className="-my-1.5 inline-block py-1.5 text-[#d98a68] underline-offset-4 hover:underline"
                          href={project.sourceUrl}
                        >
                          {t.cv.source} ↗
                        </a>
                      </>
                    ) : (
                      ` · ${t.cv.sourcePrivate}`
                    )}
                  </p>
                  <ul className="body-copy mt-2 space-y-1.5">
                    {(projectLines[project.slug] || []).map((line, li) => (
                      <li key={line} data-reveal="fade" data-reveal-delay={80 + li * 80} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-[#a59788]">
                          •
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Section>

          <Section delay={350} title={t.cv.references}>
            <p className="text-[15.5px] font-semibold">
              Youssef Mahmoud
              <span className="font-normal text-[#b5a898]">
                {t.cv.referenceRole}
              </span>
            </p>
            <p className="body-copy mt-1">
              <a
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-[#d98a68]"
                href="mailto:youssef@inorva.co"
              >
                youssef@inorva.co
              </a>{" "}
              ·{" "}
              <a
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-[#d98a68]"
                href="tel:+201500528520"
              >
                +201500528520
              </a>
            </p>
          </Section>

          <div data-reveal="fade" className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-[#333333] pt-6">
            <CardAction
              className={downloadButton}
              href="/Abdallah-Ayman-CV.pdf?v=2"
              download="Abdallah Ayman | Front-End Developer.pdf"
            >
              {t.cv.downloadPdf}<span aria-hidden="true"> ↓</span>
            </CardAction>
            <Link
              href={`${prefix}/#contact`}
              className="mono-label print-hide ms-auto inline-flex min-h-11 items-center text-[#d98a68] transition-colors hover:text-[#f1e8db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
            >
              {t.cv.getInTouch} ↗
            </Link>
          </div>

          <p data-reveal="fade" className="mono-note mt-4 text-[11.5px]">{t.cv.availabilityLine}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
