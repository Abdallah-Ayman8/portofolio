import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "./portfolioData";

const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffb38f]";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-b border-[#201f1c] bg-[#0b0b0a] pb-20 pt-8 sm:pb-24 sm:pt-12" aria-labelledby="work-heading">
      <div className="mx-auto w-[min(100%-40px,1080px)]">
        <header className="mb-6 border-t border-[#432d25] pt-6 sm:mb-9 sm:pt-8">
          <h2 id="work-heading" className="text-[clamp(2.1rem,5vw,3.8rem)] font-semibold leading-none tracking-[-.06em]">
            Selected projects <span aria-hidden="true" className="ml-1 align-middle text-lg text-[#ff8e5d]">✳</span>
          </h2>
        </header>
        <div className="grid gap-5">
          {projects.map((project) => (
            <article className="grid min-w-0 overflow-hidden rounded-2xl border border-[#39312c] bg-[#141210] md:grid-cols-2" key={project.title}>
              <div className="relative aspect-[16/9] w-full min-w-0 overflow-hidden bg-[#201812] md:aspect-auto md:min-h-60">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1120px) 540px, (min-width: 768px) 50vw, calc(100vw - 40px)"
                  loading={project.eager ? "eager" : "lazy"}
                  className="object-cover object-left"
                />
              </div>
              <div className="flex min-w-0 flex-col items-start justify-center p-4 font-[family-name:var(--font-geist-sans)] sm:p-6 lg:p-8">
                <p className="text-xs font-medium tracking-wide text-[#efb49b]">{project.type}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#fff6f0] lg:text-3xl">{project.title}</h3>
                <p className="mt-3 max-w-[45ch] text-sm leading-relaxed text-[#ddd2cb] sm:text-base">{project.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <a className={`${action} fill-button bg-[#f1eee8] text-[#191715]`} href={project.demoUrl} aria-label={`${project.title} live demo`}>
                    Live demo <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                  {project.sourceUrl ? (
                    <a className={`${action} fill-button fill-button--outline border border-[#77665d] text-[#f1eee8] hover:border-[#ffb38f]`} href={project.sourceUrl} aria-label={`${project.title} source code`}>
                      <Code2 aria-hidden="true" size={16} /> Source code
                    </a>
                  ) : (
                    <span className="px-2 text-xs text-[#bfb1a8]">Source code: private</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
