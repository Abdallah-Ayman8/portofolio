export const metadata = {
  title: "Services | Abdallah Ayman",
  description: "Fast, professional websites for small businesses and stores in Egypt — landing pages, business websites and online stores, ordered over WhatsApp.",
  alternates: { canonical: "/services", languages: { en: "/services", ar: "/ar/services", "x-default": "/services" } },
  openGraph: { type: "website", url: "/services", siteName: "Abdallah Ayman", title: "Services | Abdallah Ayman", description: "Fast, professional websites for small businesses and stores in Egypt — landing pages, business websites and online stores, ordered over WhatsApp.", locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Abdallah Ayman, front-end developer in Qalyub, Egypt" }] },
  twitter: { card: "summary_large_image", title: "Services | Abdallah Ayman", description: "Fast, professional websites for small businesses and stores in Egypt — landing pages, business websites and online stores, ordered over WhatsApp.", images: ["/og.png"] },
};

export default function ServicesLayout({ children }) {
  return children;
}
