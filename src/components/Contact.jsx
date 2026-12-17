const rows = [
  ["Email", "abdallahayman.dev@gmail.com", "mailto:abdallahayman.dev@gmail.com"],
  ["WhatsApp", "+20 127 869 9198", "https://wa.me/201278699198"],
  ["GitHub", "github.com/Abdallah-Ayman8", "https://github.com/Abdallah-Ayman8/"],
  [
    "LinkedIn",
    "linkedin.com/in/abdallah-ayman",
    "https://www.linkedin.com/in/abdallah-ayman-727811280/",
  ],
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="shell mt-11 scroll-mt-6 border-t border-[#2b2521] pt-12 sm:mt-[66px] sm:pt-16"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-6">
        <h2 className="col-span-12 text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-.04em] lg:col-span-6">
          Let&apos;s talk<span className="text-[#ff6a2b]">.</span>
        </h2>
        <div className="col-span-12 border-t border-[#2b2521] lg:col-span-5 lg:col-start-8">
          {rows.map(([label, value, href]) => (
            <a
              key={label}
              href={href}
              className="flex items-baseline justify-between gap-4 border-b border-[#2b2521] py-3 text-[14px] transition-colors hover:text-[#ff6a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b] sm:text-[15px]"
            >
              <span className="mono-label text-[11px]">{label}</span>
              <span className="text-right">{value}</span>
            </a>
          ))}
        </div>
        <p className="mono-label col-span-12 mt-1 text-[11.5px] normal-case tracking-[.02em]">
          // No form here. Each row opens your own mail or chat app, and I
          answer within a day.
        </p>
      </div>
    </section>
  );
}
