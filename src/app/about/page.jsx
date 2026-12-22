import AboutContent from "../../components/AboutContent";

export const metadata = {
  title: "About | Abdallah Ayman",
  description: "About Abdallah Ayman, front-end developer in Qalyub, Egypt: story, skills, selected projects, how he works and how to contact him.",
  alternates: { canonical: "/about", languages: { en: "/about", ar: "/ar/about", "x-default": "/about" } },
  openGraph: { type: "website", url: "/about", siteName: "Abdallah Ayman", title: "About | Abdallah Ayman", description: "About Abdallah Ayman, front-end developer in Qalyub, Egypt: story, skills, selected projects, how he works and how to contact him.", locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Abdallah Ayman, front-end developer in Qalyub, Egypt" }] },
  twitter: { card: "summary_large_image", title: "About | Abdallah Ayman", description: "About Abdallah Ayman, front-end developer in Qalyub, Egypt: story, skills, selected projects, how he works and how to contact him.", images: ["/og.png"] },
};

export default function Page() {
  return <AboutContent />;
}
