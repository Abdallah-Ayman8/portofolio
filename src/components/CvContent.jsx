"use client";

import Link from "next/link";
import { useLang } from "./Lang";
import CardAction from "./CardAction";
import Footer from "./Footer";
import Header from "./Header";
import { projects } from "./portfolioData";


const downloadButton =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#ece5db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]";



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

function Section({ title, note, children }) {
  return (
    <section className="mt-9 border-t border-[#342c26] pt-[18px] sm:mt-11 sm:pt-[22px]">
      <div className="flex items-baseline justify-between gap-5">
        <h2 className="text-[15px] font-semibold tracking-[-.01em]">{title}</h2>
        {note ? <p className="mono-label text-[10.5px]">{note}</p> : null}
      </div>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

export default function CvContent() {
  const { t } = useLang();
  const skills = t.cv.skillRows;
  const projectLines = t.cv.projectLines;
  return (
    <>
      <Header absolute hideCv />
      <main className="cv-page">
        <div className="shell pt-[34px] sm:pt-[52px]">
          <h1 className="text-[clamp(2.1rem,5.6vw,4.2rem)] font-semibold leading-[.98] tracking-[-.045em]">
            Abdallah Ayman<span className="text-[#d97757]">.</span>
          </h1>
          <p className="mt-2.5 text-[17px] tracking-[-.012em] text-[#aa9f95] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
            {t.role}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            {contact.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                dir="ltr" className="mono-label inline-flex min-h-11 items-center text-[#c6bab0] transition-colors hover:text-[#d97757] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]"
              >
                {value}
              </a>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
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

          <Section title={t.cv.profile}>
            <p className="max-w-[72ch] text-[15.5px] leading-[1.65] text-[#c6bab0]">
              {t.cv.profileText}
            </p>
          </Section>

          <Section title={t.cv.education}>
            <p className="text-[15.5px] font-semibold">{t.cv.degree}</p>
            <p className="mt-1 text-[15px] text-[#aa9f95]">
              SHA Academy{" "}
              <span className="text-[11px] tracking-[.02em] text-[#9a8d81]">
                {t.cv.inProgress}
              </span>
            </p>
          </Section>

          <Section title={t.cv.skills}>
            <dl className="grid grid-cols-1 gap-y-2.5 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-x-8">
              {skills.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-1 sm:col-span-2 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-x-8"
                >
                  <dt className="mono-label text-[10.5px]">{label}</dt>
                  <dd dir="auto" className="mt-1 text-[15px] leading-[1.6] text-[#c6bab0] sm:mt-0">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title={t.cv.experience} note="2026">
            <p className="text-[15.5px] font-semibold">
              {t.cv.jobTitle}
            </p>
            <ul className="mt-2 max-w-[72ch] space-y-1.5 text-[15px] leading-[1.6] text-[#c6bab0]">
              <li className="flex gap-2.5">
                <span aria-hidden="true" className="text-[#9a8d81]">
                  •
                </span>
                {t.cv.jobBullet}
              </li>
            </ul>
          </Section>

          <Section title={t.cv.projects} note={t.cv.threeProjects}>
            <ul className="space-y-6">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="-my-2.5 inline-flex min-h-11 items-center py-2.5 text-[15.5px] font-semibold transition-colors hover:text-[#d97757] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]"
                  >
                    {project.title}
                  </Link>
                  <p className="mono-label mt-1 text-[10.5px]">
                    <span dir="ltr">{project.stack}</span> · {t.cv.liveOnVercel} ·{" "}
                    <a
                      className="-my-1.5 inline-block py-1.5 text-[#d97757] underline-offset-4 hover:underline"
                      href={project.demoUrl}
                    >
                      {t.cv.liveDemo} ↗
                    </a>
                    {project.sourceUrl ? (
                      <>
                        {" · "}
                        <a
                          className="-my-1.5 inline-block py-1.5 text-[#d97757] underline-offset-4 hover:underline"
                          href={project.sourceUrl}
                        >
                          {t.cv.source} ↗
                        </a>
                      </>
                    ) : (
                      ` · ${t.cv.sourcePrivate}`
                    )}
                  </p>
                  <ul className="mt-2 max-w-[72ch] space-y-1.5 text-[15px] leading-[1.6] text-[#c6bab0]">
                    {(projectLines[project.slug] || []).map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-[#9a8d81]">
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

          <Section title={t.cv.references}>
            <p className="text-[15.5px] font-semibold">
              Youssef Mahmoud
              <span className="font-normal text-[#aa9f95]">
                {t.cv.referenceRole}
              </span>
            </p>
            <p className="mt-1 text-[15px] text-[#c6bab0]">
              <a
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-[#d97757]"
                href="mailto:youssef@inorva.co"
              >
                youssef@inorva.co
              </a>{" "}
              ·{" "}
              <a
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-[#d97757]"
                href="tel:+201500528520"
              >
                +201500528520
              </a>
            </p>
          </Section>

          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-[#342c26] pt-6">
            <CardAction
              className={downloadButton}
              href="/Abdallah-Ayman-CV.pdf?v=2"
              download="Abdallah Ayman | Front-End Developer.pdf"
            >
              {t.cv.downloadPdf}<span aria-hidden="true"> ↓</span>
            </CardAction>
            <Link
              href="/#contact"
              className="mono-label print-hide ms-auto inline-flex min-h-11 items-center text-[#d97757] transition-colors hover:text-[#ece5db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]"
            >
              {t.cv.getInTouch} ↗
            </Link>
          </div>

          <p className="mono-note mt-4 text-[11.5px]">{t.cv.availabilityLine}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
