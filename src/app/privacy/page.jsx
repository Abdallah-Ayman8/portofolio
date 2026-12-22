import LegalContent from "../../components/LegalContent";
export const metadata = {
  title: "Privacy | Abdallah Ayman", description: "How this portfolio handles analytics, language storage and contact messages.",
  alternates: { canonical: "/privacy", languages: { en: "/privacy", ar: "/ar/privacy", "x-default": "/privacy" } },
  openGraph: { type: "website", url: "/privacy", siteName: "Abdallah Ayman", title: "Privacy | Abdallah Ayman", description: "How this portfolio handles analytics, language storage and contact messages.", locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Privacy | Abdallah Ayman", description: "How this portfolio handles analytics, language storage and contact messages.", images: ["/og.png"] },
};
export default function Page() { return <LegalContent kind="privacy" />; }
