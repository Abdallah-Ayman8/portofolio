"use client";

import Link from "next/link";
import { useLang } from "./Lang";
import Image from "next/image";
import CardAction from "./CardAction";
import { projects } from "./portfolioData";
import LivePreview from "./LivePreview";

const button =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f1e8db] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]";

const quietButton =
  "btn-mono inline-flex min-h-11 items-center rounded-full border border-[#333333] bg-[#161616] px-4 text-[#a59788]";

const textLink =
  "mono-label inline-flex min-h-11 items-center text-[#d98a68] transition-colors hover:text-[#f1e8db] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]";

export default function Work() {
  const { lang, t, prefix } = useLang();
  return (
    <section id="work" className="shell scroll-mt-6 pb-2">
      <div data-reveal="fade" className="flex items-baseline justify-between gap-5 border-t border-[#333333] pb-[18px] pt-[22px] sm:pb-[22px] sm:pt-[26px]">
        <h2 className="h2">
          {t.work.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-[34px] sm:grid-cols-2 sm:gap-x-8 sm:gap-y-[42px] lg:gap-x-[42px]">
        {projects.map((project, i) => (
          <article key={project.title} data-reveal="tilt" data-reveal-delay={i * 130} className="group premium-card flex flex-col rounded-[4px] p-2 -m-2">
            <div data-reveal="scale" data-reveal-delay={60 + i * 130} className="card-shine relative aspect-[3/2] overflow-hidden border border-[#333333] bg-black transition-[border-color] duration-500 group-hover:border-[#d98a68]/60">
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
                <span className="absolute bottom-[14px] left-[14px] pointer-events-none z-10 rounded-full border border-white/50 bg-black/80 px-3 py-2 text-[10px] text-white shadow-md backdrop-blur-sm">
                  {lang === "ar" ? project.badgeAr || project.badge : project.badge}
                </span>
              )}
            </div>
            <div data-reveal="up" data-reveal-delay={130 + i * 130} className="mt-4 flex items-baseline justify-between gap-3.5">
              <h3 className="text-[19px] font-semibold tracking-[-.015em]">
                <Link
                  className="-my-2.5 inline-block py-2.5 transition-colors hover:text-[#d98a68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68]"
                  href={`${prefix}/work/${project.slug}`}
                >
                  {project.title}
                </Link>
              </h3>
              <span className="mono-label whitespace-nowrap text-[10.5px]">
                {lang === "ar" ? project.tagAr || project.tag : project.tag}
              </span>
            </div>
            <p data-reveal="up" data-reveal-delay={200 + i * 130} className="body-copy mt-2 line-clamp-4">
              {lang === "ar" ? project.descriptionAr || project.description : project.description}
            </p>
            <p data-reveal="fade" data-reveal-delay={270 + i * 130} dir="ltr" className="mono-label mt-2.5 text-start rtl:text-right text-[10.5px] leading-[1.7]">
              {project.stack}
            </p>
            <div data-reveal="pop" data-reveal-delay={340 + i * 130} className="mt-4 flex flex-wrap items-center gap-2.5">
              <CardAction
                className={button}
                href={project.demoUrl}
                ariaLabel={t.work.liveDemoAria(project.title)}
              >
                {t.work.liveDemo} ↗
              </CardAction>
              <CardAction
                className={button}
                href={`${prefix}/work/${project.slug}`}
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

        <aside data-reveal="up" data-reveal-delay="120" className="border-t border-[#333333] pt-4">
          <p className="mono-label">{t.work.more}</p>
          <p className="body-copy mt-2.5">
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
