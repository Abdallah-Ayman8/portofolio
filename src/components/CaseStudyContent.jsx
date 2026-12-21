"use client";

import Link from "next/link";
import CardAction from "./CardAction";
import LivePreview from "./LivePreview";
import { useLang } from "./Lang";

const button =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#ece5db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]";

const quietButton =
  "btn-mono inline-flex min-h-11 items-center rounded-full border border-[#40372f] px-4 text-[#9a8d81]";

export default function CaseStudyContent({ study, project }) {
  const { lang, t } = useLang();
  const ar = lang === "ar";
  return (
    <article className="shell pt-[34px] sm:pt-[52px]">
      <Link
        href="/#work"
        className="mono-label inline-flex min-h-11 items-center text-[#9a8d81] transition-colors hover:text-[#ece5db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]"
      >
        {ar ? "→" : "←"} {t.caseStudy.back}
      </Link>

      <h1 dir="ltr" className="mt-2 text-start text-[clamp(2.1rem,5.6vw,4.2rem)] font-semibold leading-[.98] tracking-[-.045em] rtl:text-right">
        {study.title}
        <span className="text-[#d97757]">.</span>
      </h1>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
        <span className="mono-label text-[10.5px]">{ar ? study.tagAr || study.tag : study.tag}</span>
        <span dir="ltr" className="mono-label text-[10.5px]">{study.stack}</span>
      </div>

      <div className="relative mt-7 aspect-[3/2] overflow-hidden border border-[#342c26] bg-[#100d0b] sm:aspect-[2/1]">
        <LivePreview
          src={project.demoUrl}
          title={study.title}
          href={project.demoUrl}
          poster={project.image}
          eager
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-y-5 text-[16px] leading-[1.65] text-[#c6bab0] sm:mt-10 sm:text-[17px] lg:grid-cols-[minmax(0,62ch)]">
        <p className="text-[#ece5db]">{ar ? study.introAr || study.intro : study.intro}</p>
        {(ar ? study.bodyAr || study.body : study.body).map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[#342c26] pt-6">
        <CardAction
          className={button}
          href={project.demoUrl}
          ariaLabel={t.work.liveDemoAria(study.title)}
        >
          {t.caseStudy.liveDemo} ↗
        </CardAction>
        {project.sourceUrl ? (
          <CardAction
            className={button}
            href={project.sourceUrl}
            ariaLabel={t.work.sourceAria(study.title)}
          >
            {t.caseStudy.source} ↗
          </CardAction>
        ) : (
          <span className={quietButton} title={t.caseStudy.repoPrivate}>
            {t.caseStudy.sourcePrivate}
          </span>
        )}
        <Link
          href="/#work"
          className="mono-label ms-auto inline-flex min-h-11 items-center text-[#d97757] transition-colors hover:text-[#ece5db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]"
        >
          {t.caseStudy.allWork} ↗
        </Link>
      </div>
    </article>
  );
}
