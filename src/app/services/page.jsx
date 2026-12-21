"use client";
import { useState } from "react";
import Link from "next/link";
import Header from "../../components/Header";

const WA = "https://wa.me/201278699198";
const packages = [
  { ar: "صفحة هبوط", en: "Landing Page", days: "٤–٥ أيام عمل", feats: ["صفحة واحدة احترافية لمنتجك أو خدمتك", "تصميم متجاوب مع كل الشاشات", "زر واتساب مباشر للطلبات", "سرعة تحميل عالية وSEO أساسي"] },
  { ar: "موقع شركة متكامل", en: "Business Website", days: "٧–١٠ أيام عمل", popular: true, feats: ["صفحات متعددة: من نحن، خدماتنا، تواصل", "عربي وإنجليزي مع دعم RTL كامل", "لوحة تحكم لتعديل المحتوى بنفسك", "وضع ليلي ونهاري"] },
  { ar: "متجر إلكتروني", en: "Online Store", days: "١٢–١٦ يوم عمل", feats: ["منتجات وتصنيفات وبحث وفلاتر", "سلة شراء وطلب عبر واتساب", "الدفع عند الاستلام", "لوحة تحكم للمنتجات والأسعار"] },
];
const steps = [["فهم المشروع", "نتكلم عن نشاطك وهدف الموقع والجمهور المستهدف."], ["الاتفاق والخطة", "نحدد الصفحات والمزايا والمدة والسعر قبل ما نبدأ."], ["تصميم الواجهة", "تشوف التصميم وتطلب تعديلاتك قبل البرمجة."], ["البرمجة والسرعة", "بناء الموقع بأحدث التقنيات واختباره على كل الشاشات."], ["الإطلاق والدعم", "نشر الموقع ومتابعة معاك بعد الإطلاق."]];
const faqs = [["هل السعر شامل الدومين والاستضافة؟", "السعر النهائي نتفق عليه حسب احتياجك، وأساعدك تختار الدومين والاستضافة المناسبين."], ["إزاي بيكون الدفع؟", "دفعة عند الاتفاق ودفعة عند الإطلاق، بالطريقة المناسبة ليك."], ["هل الموقع هيكون عربي وإنجليزي؟", "أيوه، أبني مواقع ثنائية اللغة مع دعم كامل للعربية RTL."], ["في دعم بعد الإطلاق؟", "أيوه، متابعة وتعديلات بسيطة بعد الإطلاق، وخطط صيانة حسب الحاجة."]];

export default function Services() {
  const [form, setForm] = useState({ name: "", phone: "", pkg: packages[1].ar, msg: "" });
  const waLink = `${WA}?text=${encodeURIComponent(`السلام عليكم، أنا ${form.name || "..."}، مهتم بباقة ${form.pkg}. ${form.msg}`)}`;
  return (<>
    <Header absolute />
    <div dir="rtl" lang="ar" className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6" style={{ fontFamily: "inherit" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "Abdallah Ayman — Web Development", areaServed: "EG", url: "https://portfolio-tau-coral-97.vercel.app/services" }) }} />
      <p className="font-mono text-xs tracking-widest text-[#ff6a2b]">SERVICES · خدماتي</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-tight">أبني مواقع سريعة واحترافية للشركات الصغيرة والمتاجر في مصر</h1>
      <p className="mt-4 max-w-[60ch] text-lg opacity-70">موقعك هو واجهة شغلك على الإنترنت. أبنيه سريع، شكله premium، ويحوّل الزوار لعملاء عبر واتساب.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={waLink} target="_blank" rel="noreferrer" className="rounded-full bg-[#ff6a2b] px-7 py-3.5 font-semibold text-white">ابدأ مشروعك عبر واتساب</a>
        <a href="#packages" className="rounded-full border px-7 py-3.5 font-semibold">شوف الباقات</a>
      </div>

      <section id="packages" className="mt-20">
        <h2 className="text-3xl font-bold">الباقات</h2>
        <p className="mt-2 opacity-70">السعر حسب احتياج مشروعك — كلمني ونحدده مع بعض.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {packages.map((p) => (
            <article key={p.en} className={`relative rounded-3xl border p-7 ${p.popular ? "border-[#ff6a2b]" : ""}`}>
              {p.popular && <span className="absolute -top-3 right-6 rounded-full bg-[#ff6a2b] px-3 py-1 text-xs font-bold text-white">الأكثر طلباً</span>}
              <h3 className="text-2xl font-bold">{p.ar}</h3>
              <p className="font-mono text-xs opacity-60" dir="ltr">{p.en}</p>
              <p className="mt-4 font-semibold text-[#ff6a2b]">التسليم: {p.days}</p>
              <ul className="mt-4 space-y-2.5">{p.feats.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <button onClick={() => { setForm({ ...form, pkg: p.ar }); document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-6 w-full rounded-full border py-3 font-semibold">اطلب الباقة دي</button>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold">شغل حقيقي</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[["PRIME STEP", "متجر أحذية ثنائي اللغة مع سلة وطلب واتساب", "/primestep-hero.webp", "https://primestep-ashen.vercel.app/en"], ["Bookify", "منصة بحث وحجز كتب", "/bookify-hero.png", "https://bookify-two-psi.vercel.app/search"]].map(([t, d, img, href]) => (
            <a key={t} href={href} target="_blank" rel="noreferrer" className="overflow-hidden rounded-3xl border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={t} className="aspect-[16/10] w-full object-cover object-top" />
              <div className="p-6"><h3 className="text-xl font-bold" dir="ltr">{t}</h3><p className="mt-1 opacity-70">{d}</p></div>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold">إزاي بنشتغل؟</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-3xl border p-6"><p className="font-mono text-3xl text-[#ff6a2b]">{i + 1}</p><h3 className="mt-3 font-bold">{t}</h3><p className="mt-2 text-sm opacity-70">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold">أسئلة شائعة</h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 opacity-70">{a}</p></details>
          ))}
        </div>
      </section>

      <section id="contact-form" className="mt-20 rounded-3xl border p-7 sm:p-10">
        <h2 className="text-3xl font-bold">جاهز نبدأ مشروعك؟</h2>
        <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); window.open(waLink, "_blank"); }}>
          <label className="block font-semibold">الاسم بالكامل<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="اسمك" /></label>
          <label className="block font-semibold">رقم واتساب<input required dir="ltr" pattern="\+?[0-9 ]{8,16}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3 text-left" placeholder="+20 ..." /></label>
          <label className="block font-semibold sm:col-span-2">الباقة<select value={form.pkg} onChange={(e) => setForm({ ...form, pkg: e.target.value })} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3">{packages.map((p) => <option key={p.en}>{p.ar}</option>)}</select></label>
          <label className="block font-semibold sm:col-span-2">تفاصيل المشروع<textarea value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} rows={4} className="mt-2 w-full rounded-2xl border bg-transparent px-4 py-3" placeholder="احكيلي عن مشروعك..." /></label>
          <button className="rounded-full bg-[#ff6a2b] py-4 font-semibold text-white sm:col-span-2">إرسال عبر واتساب</button>
        </form>
      </section>
      <p className="mt-10 text-center opacity-60"><Link href="/" className="underline">← العودة للرئيسية</Link></p>
    </div>
    </>
  );
}
