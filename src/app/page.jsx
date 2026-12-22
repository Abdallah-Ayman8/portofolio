import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Work from "../components/Work";

export const metadata = {
  title: "Abdallah Ayman | Front-End Developer",
  alternates: { canonical: "/", languages: { en: "/", ar: "/ar", "x-default": "/" } },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://portfolio-tau-coral-97.vercel.app/#person",
      name: "Abdallah Ayman",
      alternateName: "عبدالله أيمن",
      jobTitle: "Front-End Developer",
      url: "https://portfolio-tau-coral-97.vercel.app/",
      email: "mailto:abdallahayman.dev@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Qalyub",
        addressCountry: "EG",
      },
      sameAs: [
        "https://github.com/Abdallah-Ayman8/",
        "https://www.linkedin.com/in/abdallah-ayman-727811280/",
      ],
      knowsAbout: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Redux Toolkit"],
    },
    {
      "@type": "WebSite",
      "@id": "https://portfolio-tau-coral-97.vercel.app/#website",
      name: "Abdallah Ayman — Front-End Developer",
      alternateName: "عبدالله أيمن — مطوّر واجهات أمامية",
      url: "https://portfolio-tau-coral-97.vercel.app/",
      inLanguage: ["en", "ar"],
      author: { "@id": "https://portfolio-tau-coral-97.vercel.app/#person" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
