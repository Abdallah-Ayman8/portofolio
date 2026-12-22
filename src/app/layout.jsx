import { Inter, Space_Grotesk, JetBrains_Mono, Readex_Pro } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { LangProvider } from "../components/Lang";
import Analytics from "../components/Analytics";
import ScrollUx from "../components/ScrollUx";
import SkipLink from "../components/SkipLink";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// English display font: Space Grotesk gives headings a technical
// character Inter lacks; Inter stays the English body/UI font.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Arabic font: Readex Pro is designed for Arabic interfaces — open
// letterforms and tall x-height stay legible at body sizes on black,
// and its weights match the English hierarchy. Arabic subset only, so
// Latin tech names inside Arabic pages fall through to Inter/Space
// Grotesk instead of rendering in an Arabic font's Latin glyphs.
const readexArabic = Readex_Pro({
  variable: "--font-readex-pro",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  // Preload on every page (incl. English) so the first switch to
  // Arabic never paints in a fallback font.
  preload: false,
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const title = "Abdallah Ayman | Front-End Developer";
const description =
  "Abdallah Ayman is a front-end developer in Qalyub, Egypt, building web apps with React, Next.js and Tailwind CSS. Three live projects, with code where the repo is public.";

export const viewport = { themeColor: "#000000" };

export const metadata = {
  metadataBase: new URL("https://portfolio-tau-coral-97.vercel.app"),
  title,
  description,
  icons: {
    icon: [
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-32.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Abdallah Ayman",
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Abdallah Ayman, front-end developer in Qalyub, Egypt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default async function RootLayout({ children }) {
  // Set by src/proxy.js from the URL, so /ar is Arabic + RTL in the
  // server HTML itself — no English first paint, no flip, no CLS.
  const lang = (await headers()).get("x-portfolio-lang") === "ar" ? "ar" : "en";
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${inter.variable} ${spaceGrotesk.variable} ${readexArabic.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black font-sans text-[#f1e8db]">
        <LangProvider initialLang={lang}><SkipLink />{children}<ScrollUx /></LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
