import Home from "../page";

export const metadata = {
  title: "عبدالله أيمن | مطوّر واجهات أمامية",
  description: "مطوّر واجهات أمامية في قليوب، مصر، يبني تطبيقات ويب بـ React وNext.js وTailwind CSS.",
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar", "x-default": "/" } },
  openGraph: { type: "website", url: "/ar", siteName: "Abdallah Ayman", title: "عبدالله أيمن | مطوّر واجهات أمامية", description: "مطوّر واجهات أمامية في قليوب، مصر، يبني تطبيقات ويب بـ React وNext.js وTailwind CSS.", locale: "ar_EG", images: [{ url: "/og.png", width: 1200, height: 630, alt: "عبدالله أيمن، مطوّر واجهات أمامية في قليوب، مصر" }] },
  twitter: { card: "summary_large_image", title: "عبدالله أيمن | مطوّر واجهات أمامية", description: "مطوّر واجهات أمامية في قليوب، مصر، يبني تطبيقات ويب بـ React وNext.js وTailwind CSS.", images: ["/og.png"] },
};

export default function ArabicHome() {
  return <Home />;
}
