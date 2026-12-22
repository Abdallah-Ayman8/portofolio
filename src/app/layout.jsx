import { Inter, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import PrefetchRoutes from "../components/PrefetchRoutes";
import { LangProvider } from "../components/Lang";
import Analytics from "../components/Analytics";
import ScrollUx from "../components/ScrollUx";
import SkipLink from "../components/SkipLink";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  // Preload on every page (incl. English) so the first switch to
  // Arabic never paints in a fallback font.
  preload: true,
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = "Abdallah Ayman | Front-End Developer";
const description =
  "Abdallah Ayman is a front-end developer in Qalyub, Egypt, building web apps with React, Next.js and Tailwind CSS. Three live projects, with code where the repo is public.";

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
      className={`${inter.variable} ${plexArabic.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#1c1712] font-[family-name:var(--font-sans)] text-[#f1e8db]">
        <LangProvider initialLang={lang}><SkipLink />{children}<ScrollUx /></LangProvider>
        <PrefetchRoutes />
        <Analytics />
      </body>
    </html>
  );
}
