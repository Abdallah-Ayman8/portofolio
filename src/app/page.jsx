import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Work from "../components/Work";

export const metadata = {
  title: "Abdallah Ayman | Front-End Developer",
  alternates: { canonical: "/", languages: { en: "/", ar: "/ar", "x-default": "/" } },
};

export default function Home() {
  return (
    <>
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
