"use client";
import { useState } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useLang } from "../../components/Lang";

const WA = "https://wa.me/201278699198";

export default function Services() {
  const { lang, t } = useLang();
  const s = t.services;
  const [form, setForm] = useState({ name: "", phone: "", pkg: 1, msg: "" });
  const waLink = `${WA}?text=${encodeURIComponent(s.waMessage(form.name, s.packages[form.pkg].name, form.msg))}`;
  return (<>
    <Header absolute />
    <main>
    <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "Abdallah Ayman — Web Development", areaServed: "EG", url: "https://portfolio-tau-coral-97.vercel.app/services" }) }} />
      <p className="font-mono text-xs tracking-widest text-[#ff6a2b]">{s.eyebrow}</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-tight">{s.h1}</h1>
      <p className="mt-4 max-w-[60ch] text-lg opacity-70">{s.lede}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={waLink} target="_blank" rel="noreferrer" className="rounded-full bg-[#ff6a2b] px-7 py-3.5 font-semibold text-white">{s.startWhatsapp}</a>
        <a href="#packages" className="rounded-full border px-7 py-3.5 font-semibold">{s.seePackages}</a>
      </div>

      <section id="packages" className="mt-20 scroll-mt-6">
        <h2 className="text-3xl font-bold">{s.packagesTitle}</h2>
        <p className="mt-2 opacity-70">{s.packagesNote}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {s.packages.map((p, i) => (
            <article key={p.name} className={`relative rounded-3xl border p-7 ${i === 1 ? "border-[#ff6a2b]" : ""}`}>
              {i === 1 && <span className="absolute -top-3 start-6 rounded-full bg-[#ff6a2b] px-3 py-1 text-xs font-bold text-white">{s.mostRequested}</span>}
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="font-mono text-xs opacity-60" dir={lang === "ar" ? "ltr" : "rtl"}>{p.sub}</p>
              <p className="mt-4 font-semibold text-[#ff6a2b]">{s.delivery}: {p.days}</p>
              <ul className="mt-4 space-y-2.5">{p.feats.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <button onClick={() => { setForm({ ...form, pkg: i }); document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-6 w-full rounded-full border py-3 font-semibold">{s.orderPackage}</button>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold">{s.workTitle}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {s.work.map(([title, d, img, href]) => (
            <a key={title} href={href} target="_blank" rel="noreferrer" className="overflow-hidden rounded-3xl border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={title} className="aspect-[16/10] w-full object-cover object-top" />
              <div className="p-6"><h3 className="text-xl font-bold" dir="ltr">{title}</h3><p className="mt-1 opacity-70">{d}</p></div>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold">{s.howTitle}</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {s.steps.map(([title, d], i) => (
            <li key={title} className="rounded-3xl border p-6"><p className="font-mono text-3xl text-[#ff6a2b]">{i + 1}</p><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm opacity-70">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold">{s.faqTitle}</h2>
        <div className="mt-8 space-y-3">
          {s.faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 opacity-70">{a}</p></details>
          ))}
        </div>
      </section>

      <section id="contact-form" className="mt-20 scroll-mt-6 rounded-3xl border p-7 sm:p-10">
        <h2 className="text-3xl font-bold">{s.formTitle}</h2>
        <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); window.open(waLink, "_blank"); }}>
          <label className="block font-semibold">{s.fullName}<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3" placeholder={s.namePlaceholder} /></label>
          <label className="block font-semibold">{s.whatsappNumber}<input required dir="ltr" pattern="\+?[0-9 ]{8,16}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3 text-left" placeholder="+20 ..." /></label>
          <label className="block font-semibold sm:col-span-2">{s.packageLabel}<select value={form.pkg} onChange={(e) => setForm({ ...form, pkg: Number(e.target.value) })} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3">{s.packages.map((p, i) => <option key={p.name} value={i}>{p.name}</option>)}</select></label>
          <label className="block font-semibold sm:col-span-2">{s.projectDetails}<textarea value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} rows={4} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3" placeholder={s.detailsPlaceholder} /></label>
          <button className="rounded-full bg-[#ff6a2b] py-4 font-semibold text-white sm:col-span-2">{s.sendWhatsapp}</button>
        </form>
      </section>
      <p className="mt-10 text-center opacity-60"><Link href="/" className="underline">{s.backHome}</Link></p>
    </div>
    </main>
    <Footer />
    </>
  );
}
