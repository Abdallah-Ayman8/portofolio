import { notFound } from "next/navigation";

import CaseStudyContent from "../../../components/CaseStudyContent";
import Contact from "../../../components/Contact";
import Footer from "../../../components/Footer";
import Header from "../../../components/Header";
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
    alternates: { canonical: `/work/${slug}`, languages: { en: `/work/${slug}`, ar: `/ar/work/${slug}`, "x-default": `/work/${slug}` } },
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      title: `${study.title} | Abdallah Ayman`,
      description: study.intro,
      locale: "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Abdallah Ayman, front-end developer in Qalyub, Egypt" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Abdallah Ayman`,
      description: study.intro,
      images: ["/og.png"],
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  const project = projects.find((p) => p.slug === slug);
  if (!study || !project) notFound();

  return (
    <>
      <Header absolute />
      <main id="main">
        <CaseStudyContent study={study} project={project} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
