"use client";

import Link from "next/link";
import CardAction from "./CardAction";
import LivePreview from "./LivePreview";
import { useLang } from "./Lang";

const button =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f1e8db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]";

const quietButton =
  "btn-mono inline-flex min-h-11 items-center rounded-full border border-[#333333] bg-[#161616] px-4 text-[#a59788]";

export default function CaseStudyContent({ study, project }) {
  const { lang, t, prefix } = useLang();
  const ar = lang === "ar";
  return (
    <article className="shell relative pt-[34px] sm:pt-[52px]">
      <Link
        href={`${prefix}/#work`}
        data-reveal="fade" className="mono-label inline-flex min-h-11 items-center text-[#a59788] transition-colors hover:text-[#f1e8db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
      >
        {ar ? "→" : "←"} {t.caseStudy.back}
      </Link>

      <h1 dir="ltr" data-reveal="left" data-reveal-delay="80" className="h1 mt-2 text-start rtl:text-right">
        {study.title}
        <span className="text-[#d98a68]">.</span>
      </h1>

      <div data-reveal="fade" className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
        <span data-reveal="fade" data-reveal-delay="170" className="mono-label text-[10.5px]">{ar ? study.tagAr || study.tag : study.tag}</span>
        <span data-reveal="fade" data-reveal-delay="250" dir="ltr" className="mono-label text-[10.5px]">{study.stack}</span>
      </div>

      <div data-reveal="tilt" data-reveal-delay="120" className="relative mt-7 aspect-[3/2] overflow-hidden border border-[#333333] bg-black sm:aspect-[2/1]">
        <LivePreview
          src={project.demoUrl}
          title={study.title}
          href={project.demoUrl}
          poster={project.image}
          eager
        />
      </div>

      <div className="body-copy mt-8 grid grid-cols-1 gap-y-5 sm:mt-10 lg:grid-cols-[minmax(0,65ch)]">
        <p data-reveal="up" className="text-[#f1e8db]">{ar ? study.introAr || study.intro : study.intro}</p>
        {(ar ? study.bodyAr || study.body : study.body).map((paragraph, i) => (
          <p key={paragraph.slice(0, 24)} data-reveal="up" data-reveal-delay={i * 110}>{paragraph}</p>
        ))}
      </div>

      <div data-reveal="pop" data-reveal-delay="140" className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[#333333] pt-6">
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
          href={`${prefix}/#work`}
          className="mono-label ms-auto inline-flex min-h-11 items-center text-[#d98a68] transition-colors hover:text-[#f1e8db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
        >
          {t.caseStudy.allWork} ↗
        </Link>
      </div>
    </article>
  );
}
