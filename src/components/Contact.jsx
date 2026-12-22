"use client";

import { useLang } from "./Lang";

const rows = [
  ["email", "abdallahayman.dev@gmail.com", "mailto:abdallahayman.dev@gmail.com"],
  ["whatsapp", "+20 127 869 9198", "https://wa.me/201278699198"],
  ["github", "github.com/Abdallah-Ayman8", "https://github.com/Abdallah-Ayman8/"],
  [
    "linkedin",
    "linkedin.com/in/abdallah-ayman",
    "https://www.linkedin.com/in/abdallah-ayman-727811280/",
  ],
];

export default function Contact() {
  const { t } = useLang();
  return (
    <section
      id="contact"
      className="shell mt-[var(--space-section)] scroll-mt-6 border-t border-[#4a3e34] pt-12 sm:pt-16"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-6">
        <h2 data-reveal="left" className="h2 col-span-12 lg:col-span-6">
          {t.contact.title}<span className="text-[#d98a68]">.</span>
        </h2>
        <div className="col-span-12 border-t border-[#4a3e34] lg:col-span-5 lg:col-start-8">
          {rows.map(([label, value, href], i) => (
            <a
              key={label}
              href={href}
              data-reveal="right" data-reveal-delay={i * 120} className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#4a3e34] py-3 text-[14px] transition-colors hover:text-[#d98a68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d98a68] sm:text-[15px]"
            >
              <span data-reveal="fade" data-reveal-delay={60 + i * 120} className="mono-label text-[11px]">{t.contact[label]}</span>
              <span data-reveal="up" data-reveal-delay={110 + i * 120} data-reveal-distance="0.5" dir="ltr" className="min-w-0 break-words text-end">{value}</span>
            </a>
          ))}
        </div>
        <p data-reveal="fade" data-reveal-delay="520" className="mono-note col-span-12 mt-1">
          {t.contact.note}
        </p>
      </div>
    </section>
  );
}
