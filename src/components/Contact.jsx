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
      className="shell mt-11 scroll-mt-6 border-t border-[#342c26] pt-12 sm:mt-[66px] sm:pt-16"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-6">
        <h2 className="col-span-12 text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-.04em] lg:col-span-6">
          {t.contact.title}<span className="text-[#d97757]">.</span>
        </h2>
        <div className="col-span-12 border-t border-[#342c26] lg:col-span-5 lg:col-start-8">
          {rows.map(([label, value, href]) => (
            <a
              key={label}
              href={href}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#342c26] py-3 text-[14px] transition-colors hover:text-[#d97757] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97757] sm:text-[15px]"
            >
              <span className="mono-label text-[11px]">{t.contact[label]}</span>
              <span dir="ltr" className="min-w-0 break-words text-end">{value}</span>
            </a>
          ))}
        </div>
        <p className="mono-note col-span-12 mt-1">
          {t.contact.note}
        </p>
      </div>
    </section>
  );
}
