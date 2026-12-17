import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  title: "Abdallah Ayman | Front-End Developer",
  description:
    "Abdallah Ayman is a front-end developer in Giza, Egypt, building web apps with React, Next.js and Tailwind CSS. Three live projects, with code where the repo is public.",
  icons: {
    icon: [{ url: "/profile.png?v=6", type: "image/png" }],
    shortcut: [{ url: "/profile.png?v=6", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0f0b09] font-[family-name:var(--font-sans)] text-[#f4eee6]">
        {children}
      </body>
    </html>
  );
}
