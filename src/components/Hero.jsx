import CardAction from "./CardAction";
import { availability } from "./portfolioData";

const cvButton =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f4eee6] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]";

const spec = [
  ["Based", "Qalyub, Egypt"],
  ["Status", "Open to junior roles and freelance"],
  ["Experience", "EagleHit, junior React front-end developer, 2026"],
  ...(availability.arrangement ? [["Work mode", availability.arrangement]] : []),
  ...(availability.startDate ? [["Available", availability.startDate]] : []),
  [
    "Stack",
    "HTML · CSS · JavaScript · TypeScript · React · Next.js · Tailwind CSS · Redux Toolkit · Axios · REST APIs · React Hook Form · Formik · Yup · MUI · shadcn/ui · Git · GitHub",
  ],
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
      <div className="shell pt-[52px] sm:pt-[82px]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-y-0">
          <div>
            <h1 className="text-[clamp(2.1rem,5.6vw,4.6rem)] font-semibold leading-[.98] tracking-[-.045em]">
              Abdallah Ayman<span className="text-[#ff6a2b]">.</span>
            </h1>
            <p className="mt-2.5 text-[17px] tracking-[-.012em] text-[#a89a90] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
              Front-end developer
            </p>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.6] text-[#a89a90] sm:mt-7 sm:text-[18px]">
              I build interfaces that hold their shape at any width, read
              cleanly, and load without making people wait. Three projects
              below, all live.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <CardAction
                className={cvButton}
                href="/Abdallah-Ayman-CV.pdf?v=2"
                download="Abdallah Ayman | Front-End Developer.pdf"
              >
                Download CV<span aria-hidden="true"> ↓</span>
              </CardAction>
              <CardAction className={cvButton} href="/cv">
                Show CV<span aria-hidden="true"> →</span>
              </CardAction>
            </div>
          </div>

          <div className="lg:pt-2">
            <p className="text-[14.5px] leading-[1.6] text-[#a89a90]">
              Bachelor of Computer Science at SHA Academy, in progress
              {availability.graduating ? `, graduating ${availability.graduating}` : ""}.
              Working in React, Next.js and Tailwind CSS.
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
        </div>

        <div className="mt-9 grid grid-cols-1 gap-3.5 border-t border-[#2b2521] py-6 sm:mt-11 sm:grid-cols-3 sm:gap-6 sm:py-4 sm:pb-8">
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
