const spec = [
  ["Based", "Giza, Egypt"],
  ["Status", "Open to junior roles and freelance"],
  ["Stack", "React · Next.js · Tailwind · Git"],
  ["Languages", "English · Arabic"],
];

const strip = [
  ["Focus", "React, Next.js, Tailwind CSS"],
  ["Work", "Junior front-end roles, freelance"],
  ["Contact", "Email or WhatsApp, answered within a day"],
];

export default function Hero() {
  return (
    <section
      id="about"
      className="scroll-mt-6 bg-[#0f0b09] bg-[radial-gradient(52%_100%_at_88%_-14%,rgba(122,26,7,.5),rgba(15,11,9,0)_68%)]"
    >
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-0 pt-[52px] sm:pt-[82px]">
        <h1 className="col-span-12 text-[clamp(2.1rem,5.6vw,4.6rem)] font-semibold leading-[.98] tracking-[-.045em] lg:col-span-8">
          Abdallah Ayman<span className="text-[#ff6a2b]">.</span>
        </h1>
        <p className="col-span-12 mt-2.5 text-[17px] tracking-[-.012em] text-[#a89a90] sm:text-[clamp(1.125rem,2vw,1.55rem)] lg:col-span-8">
          Front-end developer
        </p>

        <div className="col-span-12 mt-7 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:pt-2">
          <p className="text-[14.5px] leading-[1.6] text-[#a89a90]">
            Second-year Computer Science student at SHA Academy, working in
            React, Next.js and Tailwind CSS.
          </p>
          <dl className="mt-4">
            {spec.map(([key, value]) => (
              <div
                key={key}
                className="grid grid-cols-[88px_minmax(0,1fr)] items-baseline gap-3 border-t border-[#2b2521] py-2.5 font-[family-name:var(--font-mono)] text-[11.5px] leading-[1.5] last:border-b"
              >
                <dt className="mono-label text-[10.5px]">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="col-span-12 mt-8 max-w-[56ch] text-[16px] leading-[1.6] text-[#a89a90] sm:mt-9 sm:text-[18px] lg:col-span-7">
          I build interfaces that hold their shape at any width, read cleanly,
          and load without making people wait. Three projects below, all live.
        </p>

        <div className="col-span-12 mt-8 grid grid-cols-1 gap-3.5 border-t border-[#2b2521] py-6 sm:mt-11 sm:grid-cols-3 sm:gap-6 sm:py-4 sm:pb-8">
          {strip.map(([label, value]) => (
            <div key={label} className="text-[13.5px] text-[#a89a90]">
              <span className="mono-label mb-1.5 block text-[10.5px]">
                {label}
              </span>
              {value}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
