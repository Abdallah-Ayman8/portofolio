import Link from "next/link";
import { notFound } from "next/navigation";

import CardAction from "../../../components/CardAction";
import Contact from "../../../components/Contact";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
import LivePreview from "../../../components/LivePreview";
import { caseStudies, caseStudySlugs } from "../../../components/caseStudies";
import { projects } from "../../../components/portfolioData";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};
  return {
    title: `${study.title} | Abdallah Ayman`,
    description: study.intro,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      title: `${study.title} | Abdallah Ayman`,
      description: study.intro,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Abdallah Ayman`,
      description: study.intro,
    },
  };
}

const button =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f4eee6] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]";

const quietButton =
  "btn-mono inline-flex min-h-11 items-center rounded-full border border-[#3a332e] px-4 text-[#8a7d73]";

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  const project = projects.find((p) => p.slug === slug);
  if (!study || !project) notFound();

  return (
    <>
      <Header absolute />
      <main>
        <article className="shell pt-[34px] sm:pt-[52px]">
          <Link
            href="/#work"
            className="mono-label inline-flex min-h-11 items-center text-[#8a7d73] transition-colors hover:text-[#f4eee6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
          >
            ← Selected work
          </Link>

          <h1 className="mt-2 text-[clamp(2.1rem,5.6vw,4.2rem)] font-semibold leading-[.98] tracking-[-.045em]">
            {study.title}
            <span className="text-[#ff6a2b]">.</span>
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
            <span className="mono-label text-[10.5px]">{study.tag}</span>
            <span className="mono-label text-[10.5px]">{study.stack}</span>
          </div>

          <div className="relative left-1/2 mt-7 aspect-[4/3] w-[min(1600px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden border border-[#2b2521] bg-[#0b0806] sm:aspect-[16/10]">
            <LivePreview
              src={project.demoUrl}
              title={study.title}
              href={project.demoUrl}
              poster={project.image}
              eager
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-y-5 text-[16px] leading-[1.65] text-[#c9bdb3] sm:mt-10 sm:text-[17px] lg:grid-cols-[minmax(0,62ch)]">
            <p className="text-[#f4eee6]">{study.intro}</p>
            {study.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[#2b2521] pt-6">
            <CardAction
              className={button}
              href={project.demoUrl}
              ariaLabel={`${study.title} live demo`}
            >
              Live demo ↗
            </CardAction>
            {project.sourceUrl ? (
              <CardAction
                className={button}
                href={project.sourceUrl}
                ariaLabel={`${study.title} source code`}
              >
                Source ↗
              </CardAction>
            ) : (
              <span className={quietButton} title="The repository is private">
                Source private
              </span>
            )}
            <Link
              href="/#work"
              className="mono-label ml-auto inline-flex min-h-11 items-center text-[#ff6a2b] transition-colors hover:text-[#f4eee6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
            >
              All work ↗
            </Link>
          </div>
        </article>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
