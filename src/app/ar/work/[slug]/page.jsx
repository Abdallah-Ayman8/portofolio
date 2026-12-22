import { caseStudies } from "../../../../components/caseStudies";

export { default, generateStaticParams } from "../../../work/[slug]/page";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return { title: "دراسة حالة | عبد الله أيمن" };
  return {
    title: `${study.title} | عبد الله أيمن`,
    description: study.introAr || study.intro,
    alternates: {
      canonical: `/ar/work/${slug}`,
      languages: { en: `/work/${slug}`, ar: `/ar/work/${slug}`, "x-default": `/work/${slug}` },
    },
    openGraph: {
      type: "article",
      url: `/ar/work/${slug}`,
      siteName: "Abdallah Ayman",
      title: `${study.title} | عبد الله أيمن`,
      description: study.introAr || study.intro,
      locale: "ar_EG",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "عبد الله أيمن، مطوّر واجهات أمامية في قليوب، مصر" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | عبد الله أيمن`,
      description: study.introAr || study.intro,
      images: ["/og.png"],
    },
  };
}
