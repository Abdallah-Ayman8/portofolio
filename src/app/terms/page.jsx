import LegalContent from "../../components/LegalContent";
export const metadata = {
  title: "Terms | Abdallah Ayman", description: "Simple terms for using this portfolio and ordering a website.",
  alternates: { canonical: "/terms", languages: { en: "/terms", ar: "/ar/terms", "x-default": "/terms" } },
  openGraph: { type: "website", url: "/terms", siteName: "Abdallah Ayman", title: "Terms | Abdallah Ayman", description: "Simple terms for using this portfolio and ordering a website.", locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Terms | Abdallah Ayman", description: "Simple terms for using this portfolio and ordering a website.", images: ["/og.png"] },
};
export default function Page() { return <LegalContent kind="terms" />; }
