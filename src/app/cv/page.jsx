import Link from "next/link";
import CardAction from "../../components/CardAction";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { availability, projects } from "../../components/portfolioData";

export const metadata = {
  title: "CV | Abdallah Ayman",
  description:
    "The CV of Abdallah Ayman, front-end developer in Qalyub, Egypt: profile, education, skills, experience and projects, with a PDF to download.",
  alternates: { canonical: "/cv" },
  openGraph: {
    type: "profile",
    url: "/cv",
    title: "CV | Abdallah Ayman",
    description:
      "Profile, education, skills, experience and projects, with a PDF to download.",
  },
};

const downloadButton =
  "card-button fill-button btn-mono inline-flex min-h-11 items-center rounded-full border border-[#f4eee6] px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]";

const skills = [
  ["Languages & frameworks", "HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS"],
  ["State & data", "Redux Toolkit, Axios, REST APIs"],
  ["Forms & validation", "React Hook Form, Formik, Yup"],
  ["UI libraries", "Material UI (MUI), shadcn/ui, Tailwind CSS"],
  ["Tools", "Git, GitHub"],
  ["Soft skills", "Communication, problem-solving, teamwork, adaptability"],
];

const projectLines = {
  primestep: [
    "Bilingual storefront for a footwear shop in Egypt, in English and Arabic with a right-to-left layout.",
    "Size selection, a cart and a WhatsApp checkout, deployed live on Vercel.",
  ],
  recipelab: [
    "Front-end web application for browsing and managing recipes, built with a focus on clean UI and responsive layout.",
    "Deployed live on Vercel, demonstrating an end-to-end build and deployment workflow.",
  ],
  bookify: [
    "Front-end application for discovering and organizing books, built as a React component-driven project.",
    "Deployed live on Vercel.",
  ],
};

const contact = [
  ["Email", "abdallahayman.dev@gmail.com", "mailto:abdallahayman.dev@gmail.com"],
  ["Phone", "+20 127 869 9198", "tel:+201278699198"],
  ["GitHub", "github.com/Abdallah-Ayman8", "https://github.com/Abdallah-Ayman8/"],
  [
    "LinkedIn",
    "linkedin.com/in/abdallah-ayman-727811280",
    "https://www.linkedin.com/in/abdallah-ayman-727811280/",
  ],
];

function Section({ title, note, children }) {
  return (
    <section className="mt-9 border-t border-[#2b2521] pt-[18px] sm:mt-11 sm:pt-[22px]">
      <div className="flex items-baseline justify-between gap-5">
        <h2 className="text-[15px] font-semibold tracking-[-.01em]">{title}</h2>
        {note ? <p className="mono-label text-[10.5px]">{note}</p> : null}
      </div>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <>
      <Header absolute hideCv />
      <main className="cv-page">
        <div className="shell pt-[34px] sm:pt-[52px]">
          <h1 className="text-[clamp(2.1rem,5.6vw,4.2rem)] font-semibold leading-[.98] tracking-[-.045em]">
            Abdallah Ayman<span className="text-[#ff6a2b]">.</span>
          </h1>
          <p className="mt-2.5 text-[17px] tracking-[-.012em] text-[#a89a90] sm:text-[clamp(1.125rem,2vw,1.55rem)]">
            Front-end developer
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            {contact.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                className="mono-label inline-flex min-h-11 items-center text-[#c9bdb3] transition-colors hover:text-[#ff6a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
              >
                {value}
              </a>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <CardAction
              className={downloadButton}
              href="/Abdallah-Ayman-CV.pdf?v=2"
              download="Abdallah Ayman | Front-End Developer.pdf"
            >
              Download PDF<span aria-hidden="true"> ↓</span>
            </CardAction>
            <p className="mono-note print-hide max-w-[36ch] text-[11.5px]">
              One page, A4. This is the file to attach to an application.
            </p>
          </div>

          <Section title="Profile">
            <p className="max-w-[72ch] text-[15.5px] leading-[1.65] text-[#c9bdb3]">
              Front-end developer focused on building clean, responsive web
              interfaces with React, Next.js, TypeScript and Tailwind CSS,
              alongside a Bachelor of Computer Science degree{" "}
              <span className="text-[11px] tracking-[.02em] text-[#8a7d73]">
                (in progress)
              </span>{" "}
              at SHA Academy. Comfortable across the front-end stack:
              component-driven architecture, state management with Redux
              Toolkit, REST API integration with Axios, form handling and
              validation with React Hook Form, Formik and Yup, and UI built on
              Material UI and shadcn/ui, with Git and GitHub for version
              control. Hands-on experience shipping and deploying live projects
              to Vercel.
            </p>
          </Section>

          <Section title="Education">
            <p className="text-[15.5px] font-semibold">Bachelor of Computer Science</p>
            <p className="mt-1 text-[15px] text-[#a89a90]">
              SHA Academy{" "}
              <span className="text-[11px] tracking-[.02em] text-[#8a7d73]">
                (In Progress)
              </span>
            </p>
          </Section>

          <Section title="Skills">
            <dl className="grid grid-cols-1 gap-y-2.5 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-x-8">
              {skills.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-1 sm:col-span-2 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-x-8"
                >
                  <dt className="mono-label text-[10.5px]">{label}</dt>
                  <dd className="mt-1 text-[15px] leading-[1.6] text-[#c9bdb3] sm:mt-0">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Experience" note="2026">
            <p className="text-[15.5px] font-semibold">
              EagleHit — Junior React Front-End Developer
            </p>
            <ul className="mt-2 max-w-[72ch] space-y-1.5 text-[15px] leading-[1.6] text-[#c9bdb3]">
              <li className="flex gap-2.5">
                <span aria-hidden="true" className="text-[#8a7d73]">
                  •
                </span>
                Built a real estate web app with React, Tailwind CSS, Redux
                Toolkit, axios, yup and formik.
              </li>
            </ul>
          </Section>

          <Section title="Projects" note="Three projects">
            <ul className="space-y-6">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="-my-2.5 inline-flex min-h-11 items-center py-2.5 text-[15.5px] font-semibold transition-colors hover:text-[#ff6a2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
                  >
                    {project.title}
                  </Link>
                  <p className="mono-label mt-1 text-[10.5px]">
                    {project.stack} · Live on Vercel ·{" "}
                    <a
                      className="-my-1.5 inline-block py-1.5 text-[#ff6a2b] underline-offset-4 hover:underline"
                      href={project.demoUrl}
                    >
                      Live demo ↗
                    </a>
                    {project.sourceUrl ? (
                      <>
                        {" · "}
                        <a
                          className="-my-1.5 inline-block py-1.5 text-[#ff6a2b] underline-offset-4 hover:underline"
                          href={project.sourceUrl}
                        >
                          Source ↗
                        </a>
                      </>
                    ) : (
                      " · Source private"
                    )}
                  </p>
                  <ul className="mt-2 max-w-[72ch] space-y-1.5 text-[15px] leading-[1.6] text-[#c9bdb3]">
                    {(projectLines[project.slug] || []).map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-[#8a7d73]">
                          •
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="References">
            <p className="text-[15.5px] font-semibold">
              Youssef Mahmoud
              <span className="font-normal text-[#a89a90]">
                , Software Engineer and Founder of Inorva
              </span>
            </p>
            <p className="mt-1 text-[15px] text-[#c9bdb3]">
              <a
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-[#ff6a2b]"
                href="mailto:youssef@inorva.co"
              >
                youssef@inorva.co
              </a>{" "}
              ·{" "}
              <a
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-[#ff6a2b]"
                href="tel:+201500528520"
              >
                +201500528520
              </a>
            </p>
          </Section>

          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-[#2b2521] pt-6">
            <CardAction
              className={downloadButton}
              href="/Abdallah-Ayman-CV.pdf?v=2"
              download="Abdallah Ayman | Front-End Developer.pdf"
            >
              Download PDF<span aria-hidden="true"> ↓</span>
            </CardAction>
            <Link
              href="/#contact"
              className="mono-label print-hide ml-auto inline-flex min-h-11 items-center text-[#ff6a2b] transition-colors hover:text-[#f4eee6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
            >
              Get in touch ↗
            </Link>
          </div>

          {availability.startDate ? (
            <p className="mono-note mt-4 text-[11.5px]">
              {availability.arrangement}, available {availability.startDate.toLowerCase()}.
            </p>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
