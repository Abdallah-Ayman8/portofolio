import { caseStudies } from "../../../../components/caseStudies";

export { default, generateStaticParams } from "../../../work/[slug]/page";

// Unknown slugs are a real 404, same as the English route.
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return { title: "دراسة حالة | عبدالله أيمن" };
  return {
    title: `${study.title} | عبدالله أيمن`,
    description: study.introAr || study.intro,
    alternates: {
      canonical: `/ar/work/${slug}`,
      languages: { en: `/work/${slug}`, ar: `/ar/work/${slug}`, "x-default": `/work/${slug}` },
    },
    openGraph: {
      type: "article",
      url: `/ar/work/${slug}`,
      siteName: "Abdallah Ayman",
      title: `${study.title} | عبدالله أيمن`,
      description: study.introAr || study.intro,
      locale: "ar_EG",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "عبدالله أيمن، مطوّر واجهات أمامية في قليوب، مصر" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | عبدالله أيمن`,
      description: study.introAr || study.intro,
      images: ["/og.png"],
    },
  };
}
