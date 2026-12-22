import LegalContent from "../../../components/LegalContent";
export const metadata = {
  title: "الخصوصية | عبدالله أيمن", description: "كيف يتعامل هذا الموقع مع التحليلات وحفظ اللغة ورسائل التواصل.",
  alternates: { canonical: "/ar/privacy", languages: { en: "/privacy", ar: "/ar/privacy", "x-default": "/privacy" } },
  openGraph: { type: "website", url: "/ar/privacy", siteName: "Abdallah Ayman", title: "الخصوصية | عبدالله أيمن", description: "كيف يتعامل هذا الموقع مع التحليلات وحفظ اللغة ورسائل التواصل.", locale: "ar_EG", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "الخصوصية | عبدالله أيمن", description: "كيف يتعامل هذا الموقع مع التحليلات وحفظ اللغة ورسائل التواصل.", images: ["/og.png"] },
};
export default function Page() { return <LegalContent kind="privacy" />; }
