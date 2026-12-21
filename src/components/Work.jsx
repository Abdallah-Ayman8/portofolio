"use client";

import Link from "next/link";
import { useLang } from "./Lang";
import Image from "next/image";
import CardAction from "./CardAction";
import { projects } from "./portfolioData";
import LivePreview from "./LivePreview";

const button =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#ece5db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]";

const quietButton =
  "btn-mono inline-flex min-h-11 items-center rounded-full border border-[#40372f] px-4 text-[#9a8d81]";

const textLink =
  "mono-label inline-flex min-h-11 items-center text-[#d97757] transition-colors hover:text-[#ece5db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]";

export default function Work() {
  const { lang, t } = useLang();
  return (
    <section id="work" className="shell scroll-mt-6 pb-2">
      <div className="flex items-baseline justify-between gap-5 border-t border-[#342c26] pb-[18px] pt-[22px] sm:pb-[22px] sm:pt-[26px]">
        <h2 className="text-[15px] font-semibold tracking-[-.01em]">
          {t.work.title}
        </h2>
        <p className="mono-label">{t.work.count}</p>
      </div>

      <div className="grid grid-cols-1 gap-[34px] sm:grid-cols-2 sm:gap-x-[42px] sm:gap-y-[42px]">
        {projects.map((project) => (
          <article key={project.title} data-reveal className="group premium-card flex flex-col rounded-[4px] p-2 -m-2">
            <div className="card-shine relative aspect-[3/2] overflow-hidden border border-[#342c26] bg-[#100d0b] transition-[border-color] duration-500 group-hover:border-[#d97757]/60">
              {project.demoUrl ? (
                <LivePreview
                  src={project.demoUrl}
                  title={project.title}
                  href={project.demoUrl}
                  poster={project.image}
                  eager={project.eager}
                />
              ) : (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 1240px) 560px, (min-width: 640px) 45vw, calc(100vw - 52px)"
                loading={project.eager ? "eager" : "lazy"}
                className="object-cover object-left-top"
              />
              )}
              {project.badge && (
                <span className="absolute bottom-[14px] left-[14px] pointer-events-none z-10 rounded-full border border-white/50 bg-[#12100ecc] px-3 py-2 text-[10px] text-white shadow-xl backdrop-blur-sm">
                  {lang === "ar" ? project.badgeAr || project.badge : project.badge}
                </span>
              )}
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3.5">
              <h3 className="text-[19px] font-semibold tracking-[-.015em]">
                <Link
                  className="-my-2.5 inline-block py-2.5 transition-colors hover:text-[#d97757] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757]"
                  href={`/work/${project.slug}`}
                >
                  {project.title}
                </Link>
              </h3>
              <span className="mono-label whitespace-nowrap text-[10.5px]">
                {lang === "ar" ? project.tagAr || project.tag : project.tag}
              </span>
            </div>
            <p className="mt-2 max-w-[44ch] text-[15px] leading-[1.6] text-[#aa9f95]">
              {lang === "ar" ? project.descriptionAr || project.description : project.description}
            </p>
            <p dir="ltr" className="mono-label mt-2.5 text-start rtl:text-right text-[10.5px] leading-[1.7]">
              {project.stack}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <CardAction
                className={button}
                href={project.demoUrl}
                ariaLabel={t.work.liveDemoAria(project.title)}
              >
                {t.work.liveDemo} ↗
              </CardAction>
              <CardAction
                className={button}
                href={`/work/${project.slug}`}
                ariaLabel={t.work.caseStudyAria(project.title)}
              >
                {t.work.caseStudy} ↗
              </CardAction>
              {project.sourceUrl ? (
                <CardAction
                  className={button}
                  href={project.sourceUrl}
                  ariaLabel={t.work.sourceAria(project.title)}
                >
                  {t.work.source} ↗
                </CardAction>
              ) : (
                <CardAction
                  className={quietButton}
                  title={t.work.repoPrivate}
                >
                  {t.work.sourcePrivate}
                </CardAction>
              )}
            </div>
          </article>
        ))}

        <aside className="border-t border-[#342c26] pt-4">
          <p className="mono-label">{t.work.more}</p>
          <p className="mt-2.5 max-w-[38ch] text-[14.5px] leading-[1.6] text-[#aa9f95]">
            {t.work.moreText}
          </p>
          <a
            className={`${textLink} mt-1.5`}
            href="https://github.com/Abdallah-Ayman8/"
          >
            github.com/Abdallah-Ayman8 ↗
          </a>
        </aside>
      </div>
    </section>
  );
}
