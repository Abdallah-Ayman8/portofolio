"use client";
import Header from "./Header";
import Footer from "./Footer";
import { useLang } from "./Lang";

const copy = {
  privacy: {
    en: { title: "Privacy", intro: "This portfolio is a personal showcase. It does not sell your data.", sections: [
      ["What is collected", "Anonymous usage analytics (pages visited, scrolling and clicks) through PostHog, to understand how the site is used. Form details you type on the Services page are only used to compose the WhatsApp message you choose to send; they are not stored on this site."],
      ["Cookies and local storage", "Your language choice is saved in your browser so the site remembers it. Analytics may set its own cookies."],
      ["Your choices", "You can block cookies and analytics in your browser settings, and you can ask me to delete any message you sent me. Contact me through the contact section on the home page."],
    ]},
    ar: { title: "الخصوصية", intro: "هذا الموقع معرض أعمال شخصي، ولا يبيع بياناتك.", sections: [
      ["ما الذي يُجمع", "تحليلات استخدام مجهولة الهوية (الصفحات التي تزورها والتمرير والنقرات) عبر PostHog لفهم كيفية استخدام الموقع. البيانات التي تكتبها في نموذج صفحة الخدمات تُستخدم فقط لتكوين رسالة واتساب التي تختار إرسالها، ولا تُحفظ على هذا الموقع."],
      ["ملفات تعريف الارتباط والتخزين المحلي", "يُحفظ اختيارك للغة في متصفحك ليتذكره الموقع، وقد تضع أدوات التحليلات ملفات تعريف ارتباط خاصة بها."],
      ["اختياراتك", "يمكنك حظر ملفات تعريف الارتباط والتحليلات من إعدادات متصفحك، ويمكنك أن تطلب مني حذف أي رسالة أرسلتها لي. تواصل معي من قسم التواصل في الصفحة الرئيسية."],
    ]},
  },
  terms: {
    en: { title: "Terms", intro: "Simple terms for using this portfolio and ordering a website.", sections: [
      ["The work", "Packages on the Services page describe what is included and the typical delivery time. The final price and timeline are agreed with you directly before work starts, based on your project."],
      ["Content", "Project names, screenshots and text on this site belong to their owners and are shown to present past work. Please do not copy them as your own."],
      ["Contact", "Questions about a project, a package or these terms: message me through the contact section on the home page."],
    ]},
    ar: { title: "الشروط", intro: "شروط بسيطة لاستخدام هذا الموقع وطلب موقع إلكتروني.", sections: [
      ["العمل", "تصف الباقات في صفحة الخدمات ما تشمله ومدة التنفيذ المعتادة. يُتفق على السعر النهائي والمدة معك مباشرة قبل بدء العمل، حسب مشروعك."],
      ["المحتوى", "أسماء المشاريع ولقطات الشاشة والنصوص على هذا الموقع ملك لأصحابها وتُعرض لتقديم أعمال سابقة. من فضلك لا تنسخها وتنسبها لنفسك."],
      ["التواصل", "لأي سؤال عن مشروع أو باقة أو هذه الشروط، راسلني من قسم التواصل في الصفحة الرئيسية."],
    ]},
  },
};

export default function LegalContent({ kind }) {
  const { lang } = useLang();
  const c = copy[kind][lang] || copy[kind].en;
  return (
    <div className="flex min-h-[100svh] flex-col">
      <Header absolute />
      <main id="main" className="shell flex-1 pt-[52px] sm:pt-[82px]">
        <h1 className="h1">{c.title}<span className="text-[#d98a68]">.</span></h1>
        <p className="body-copy mt-6">{c.intro}</p>
        {c.sections.map(([h, body]) => (
          <section key={h} className="mt-10">
            <h2 className="h2">{h}</h2>
            <p className="body-copy mt-3">{body}</p>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
