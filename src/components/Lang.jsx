"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";

// English is the default and the fallback: the server renders English, and
// Arabic only appears once the visitor picks it (or returns with it saved).
const dict = {
  en: {
    name: "Abdallah Ayman",
    role: "Front-end developer",
    roleSlash: "/ front-end developer",
    nav: { home: "Home", work: "Work", about: "About", contact: "Contact", services: "Services", cv: "CV", showCv: "Show CV", openToWork: "Open to work", menu: "All pages menu", mainNav: "Main" },
    hero: {
      intro: "I build interfaces that hold their shape at any width, read cleanly, and load without making people wait.",
      downloadCv: "Download CV",
      showCv: "Show CV",
      degree: "Bachelor of Computer Science at SHA Academy, in progress",
      graduating: (y) => `, graduating ${y}`,
      degreeTail: ". Working in React, Next.js and Tailwind CSS.",
      spec: [
        ["Based", "Qalyub, Egypt"],
        ["Status", "Open to junior roles and freelance"],
        ["Experience", "EagleHit, junior React front-end developer, 2026"],
        ["Work mode", "Remote only"],
        ["Available", "Immediately"],
        ["Stack", "HTML · CSS · JavaScript · TypeScript · React · Next.js · Tailwind CSS · Redux Toolkit · Axios · REST APIs · React Hook Form · Formik · Yup · MUI · shadcn/ui · Git · GitHub"],
        ["Languages", "English · Arabic"],
      ],
      strip: [
        ["Focus", "React, Next.js, Tailwind CSS"],
        ["Work", "Junior front-end roles, freelance"],
        ["Contact", "Email or WhatsApp, answered within a day"],
      ],
    },
    work: {
      title: "Selected work", count: "Three projects", liveDemo: "Live demo", caseStudy: "Case study",
      source: "Source", sourcePrivate: "Source private", repoPrivate: "The repository is private",
      more: "More", moreText: "These are the ones I would show first. The rest, including small experiments, sit on GitHub.",
      liveDemoAria: (t) => `${t} live demo`, caseStudyAria: (t) => `${t} case study`, sourceAria: (t) => `${t} source code`,
      loadingSite: "Loading live site…", livePreviewOf: (t) => `Live preview of ${t}`, loadingPreviewOf: (t) => `Loading live preview of ${t}`,
    },
    contact: {
      title: "Let's talk", email: "Email", whatsapp: "WhatsApp", github: "GitHub", linkedin: "LinkedIn",
      note: "// No form here. Each row opens your own mail or chat app, and I answer within a day.",
    },
    about: {
      eyebrow: "ABOUT",
      chatWhatsapp: "Chat on WhatsApp",
      spec: [
        ["Based", "Qalyub, Egypt"],
        ["Status", "Open to junior roles and freelance"],
        ["Experience", "EagleHit, junior React front-end developer, 2026"],
        ["Education", "SHA Academy — Bachelor of Computer Science, in progress"],
        ["Work mode", "Remote only"],
        ["Available", "Immediately"],
        ["Languages", "English · Arabic"],
      ],
      storyTitle: "About me",
      story: [
        "Front-end developer focused on building clean, responsive web interfaces with React, Next.js, TypeScript and Tailwind CSS, alongside a Bachelor of Computer Science degree (in progress) at SHA Academy. Comfortable across the front-end stack: component-driven architecture, state management with Redux Toolkit, REST API integration with Axios, form handling and validation with React Hook Form, Formik and Yup, and UI built on Material UI and shadcn/ui, with Git and GitHub for version control. Hands-on experience shipping and deploying live projects to Vercel.",
        "At EagleHit, as a junior React front-end developer, I built a real estate web app with React, Tailwind CSS, Redux Toolkit, axios, yup and formik.",
        "For small businesses and stores in Egypt, I build fast, professional websites — landing pages, complete business websites and online stores — in Arabic and English with full RTL support, built to turn visitors into WhatsApp customers.",
      ],
      buildTitle: "What I build",
      projectsTitle: "Selected projects",
      ctaButton: "Start your project",
    },
    footer: { left: "Abdallah Ayman · Front-end developer", right: "Built with Next.js and Tailwind CSS", privacy: "Privacy", terms: "Terms" },
    caseStudy: { back: "Selected work", liveDemo: "Live demo", source: "Source", sourcePrivate: "Source private", repoPrivate: "The repository is private", allWork: "All work" },
    notFound: {
      title: "This page isn't here",
      text: "The link may be old, or the address mistyped. The work and the contact details are still where they were.",
      seeWork: "See the work", contact: "Contact",
    },
    cv: {
      downloadPdf: "Download PDF",
      downloadNote: "One page, A4. This is the file to attach to an application.",
      profile: "Profile",
      profileText: "Front-end developer focused on building clean, responsive web interfaces with React, Next.js, TypeScript and Tailwind CSS, alongside a Bachelor of Computer Science degree (in progress) at SHA Academy. Comfortable across the front-end stack: component-driven architecture, state management with Redux Toolkit, REST API integration with Axios, form handling and validation with React Hook Form, Formik and Yup, and UI built on Material UI and shadcn/ui, with Git and GitHub for version control. Hands-on experience shipping and deploying live projects to Vercel.",
      education: "Education", degree: "Bachelor of Computer Science", inProgress: "(In Progress)",
      skills: "Skills",
      skillRows: [
        ["Languages & frameworks", "HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS"],
        ["State & data", "Redux Toolkit, Axios, REST APIs"],
        ["Forms & validation", "React Hook Form, Formik, Yup"],
        ["UI libraries", "Material UI (MUI), shadcn/ui, Tailwind CSS"],
        ["Tools", "Git, GitHub"],
        ["Soft skills", "Communication, problem-solving, teamwork, adaptability"],
      ],
      experience: "Experience",
      jobTitle: "EagleHit — Junior React Front-End Developer",
      jobBullet: "Built a real estate web app with React, Tailwind CSS, Redux Toolkit, axios, yup and formik.",
      projects: "Projects", threeProjects: "Three projects",
      liveOnVercel: "Live on Vercel", liveDemo: "Live demo", source: "Source", sourcePrivate: "Source private",
      references: "References", referenceRole: ", Software Engineer and Founder of Inorva",
      getInTouch: "Get in touch",
      availabilityLine: "Remote only, available immediately.",
      email: "Email", phone: "Phone",
      projectLines: {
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
      },
    },
    services: {
      eyebrow: "SERVICES",
      h1: "I build fast, professional websites for small businesses and stores in Egypt",
      lede: "Fast, premium-looking, and built to turn visitors into WhatsApp customers.",
      startWhatsapp: "Start your project on WhatsApp",
      seePackages: "See the packages",
      packagesTitle: "Packages",
      packagesNote: "Pricing depends on what your project needs — talk to me and we agree it together.",
      mostRequested: "Most requested",
      delivery: "Delivery",
      orderPackage: "Order this package",
      workTitle: "Real work", visitSite: "Visit site",
      howTitle: "How we work",
      faqTitle: "Frequently asked questions",
      formTitle: "Ready to start your project?",
      fullName: "Full name", namePlaceholder: "Your name",
      whatsappNumber: "WhatsApp number",
      packageLabel: "Package",
      projectDetails: "Project details", detailsPlaceholder: "Tell me about your project...",
      sendWhatsapp: "Send via WhatsApp",
      groupDetails: "Your details", groupProject: "Project",
      detailsHint: "A sentence or two is enough",
      previewLabel: "WhatsApp preview", readyToSend: "Ready to send",
      formErrors: { name: "Please enter your name.", phone: "Enter a valid WhatsApp number, e.g. +20 100 123 4567.", pkg: "Please choose a package." },
      backHome: "← Back to home",
      waMessage: (name, phone, pkg, msg) => `Hello${name ? `, I'm ${name}` : ""}. ${pkg ? `I'm interested in the ${pkg} package.` : "I'd like to start a project."}${phone ? ` My WhatsApp number: ${phone}.` : ""}${msg ? ` ${msg}` : ""}`,
      packages: [
        { name: "Landing Page", sub: "One-page website", days: "4–5 working days", feats: ["One professional page for your product or service", "Responsive design for every screen", "Direct WhatsApp button for orders", "Fast loading and basic SEO"] },
        { name: "Business Website", sub: "Complete company website", days: "7–10 working days", feats: ["Multiple pages: about, services, contact", "Arabic and English with full RTL support", "Dashboard to edit content yourself", "Light and dark mode"] },
        { name: "Online Store", sub: "E-commerce store", days: "12–16 working days", feats: ["Products, categories, search and filters", "Cart and ordering over WhatsApp", "Cash on delivery", "Dashboard for products and prices"] },
      ],
      work: [
        ["PRIME STEP", "Bilingual shoe store with cart and WhatsApp ordering", "/primestep-hero.webp", "https://primestep-ashen.vercel.app/en"],
        ["RecipeLab", "Recipe search with favourites and a random dish", "/recipelab-hero.png", "https://recipe-lab-eta.vercel.app/"],
        ["Bookify", "Book search with a personal saved library", "/bookify-hero.png", "https://bookify-two-psi.vercel.app/"],
      ],
      steps: [
        ["Understanding the project", "We talk about your business, the site's goal and your audience."],
        ["Agreement and plan", "We agree the pages, features, timeline and price before starting."],
        ["Interface design", "You see the design and request changes before any code."],
        ["Development and speed", "Building the site with modern tech and testing on every screen."],
        ["Launch and support", "Publishing the site and following up with you after launch."],
      ],
      faqs: [
        ["Is the price including domain and hosting?", "The final price is agreed based on your needs, and I help you pick the right domain and hosting."],
        ["How does payment work?", "A deposit on agreement and the rest on launch, by whichever method suits you."],
        ["Will the site be in Arabic and English?", "Yes, I build bilingual sites with full Arabic RTL support."],
        ["Is there support after launch?", "Yes, follow-up and small changes after launch, with maintenance plans as needed."],
      ],
    },
  },
  ar: {
    name: "عبدالله أيمن",
    role: "مطوّر واجهات أمامية",
    roleSlash: "/ مطوّر واجهات أمامية",
    nav: { home: "الرئيسية", work: "الأعمال", about: "عني", contact: "تواصل", services: "الخدمات", cv: "السيرة الذاتية", showCv: "عرض السيرة الذاتية", openToWork: "متاح للعمل", menu: "قائمة كل الصفحات", mainNav: "التنقل الرئيسي" },
    hero: {
      intro: "أبني واجهات تحافظ على شكلها في أي عرض شاشة، وتُقرأ بوضوح، وتحمّل دون أن تجعل الناس ينتظرون.",
      downloadCv: "تحميل السيرة الذاتية",
      showCv: "عرض السيرة الذاتية",
      degree: "بكالوريوس علوم الحاسب في أكاديمية SHA، قيد الدراسة",
      graduating: (y) => `، التخرج ${y}`,
      degreeTail: ". أعمل بـ React وNext.js وTailwind CSS.",
      spec: [
        ["المقر", "قليوب، مصر"],
        ["الحالة", "متاح لوظائف المبتدئين والعمل الحر"],
        ["الخبرة", "EagleHit، مطوّر واجهات React مبتدئ، 2026"],
        ["طريقة العمل", "عن بُعد فقط"],
        ["الإتاحة", "فوراً"],
        ["التقنيات", "HTML · CSS · JavaScript · TypeScript · React · Next.js · Tailwind CSS · Redux Toolkit · Axios · REST APIs · React Hook Form · Formik · Yup · MUI · shadcn/ui · Git · GitHub"],
        ["اللغات", "الإنجليزية · العربية"],
      ],
      strip: [
        ["التركيز", "React وNext.js وTailwind CSS"],
        ["العمل", "وظائف واجهات أمامية للمبتدئين، عمل حر"],
        ["التواصل", "بريد إلكتروني أو واتساب، والرد خلال يوم"],
      ],
    },
    work: {
      title: "أعمال مختارة", count: "ثلاثة مشاريع", liveDemo: "عرض مباشر", caseStudy: "دراسة الحالة",
      source: "الكود", sourcePrivate: "الكود خاص", repoPrivate: "المستودع خاص",
      more: "المزيد", moreText: "هذه هي ما أعرضه أولاً. الباقي، بما فيه التجارب الصغيرة، موجود على GitHub.",
      liveDemoAria: (t) => `عرض مباشر لـ ${t}`, caseStudyAria: (t) => `دراسة حالة ${t}`, sourceAria: (t) => `كود ${t}`,
      loadingSite: "جارٍ تحميل الموقع المباشر…", livePreviewOf: (t) => `معاينة مباشرة لـ ${t}`, loadingPreviewOf: (t) => `جارٍ تحميل المعاينة المباشرة لـ ${t}`,
    },
    contact: {
      title: "لنتحدث", email: "البريد الإلكتروني", whatsapp: "واتساب", github: "GitHub", linkedin: "LinkedIn",
      note: "// لا يوجد نموذج هنا. كل صف يفتح تطبيق البريد أو المحادثة لديك، وأرد خلال يوم.",
    },
    about: {
      eyebrow: "عني",
      chatWhatsapp: "محادثة عبر واتساب",
      spec: [
        ["المقر", "قليوب، مصر"],
        ["الحالة", "متاح لوظائف المبتدئين والعمل الحر"],
        ["الخبرة", "EagleHit، مطوّر واجهات React مبتدئ، 2026"],
        ["التعليم", "أكاديمية SHA — بكالوريوس علوم الحاسب، قيد الدراسة"],
        ["طريقة العمل", "عن بُعد فقط"],
        ["الإتاحة", "فوراً"],
        ["اللغات", "الإنجليزية · العربية"],
      ],
      storyTitle: "نبذة عني",
      story: [
        "مطوّر واجهات أمامية يركّز على بناء واجهات ويب نظيفة ومتجاوبة باستخدام React وNext.js وTypeScript وTailwind CSS، إلى جانب بكالوريوس علوم الحاسب (قيد الدراسة) في أكاديمية SHA. متمكّن من منظومة الواجهات الأمامية: معمارية قائمة على المكونات، وإدارة الحالة بـ Redux Toolkit، وربط REST APIs بـ Axios، ومعالجة النماذج والتحقق منها بـ React Hook Form وFormik وYup، وواجهات مبنية على Material UI وshadcn/ui، مع Git وGitHub للتحكم في الإصدارات. خبرة عملية في إطلاق ونشر مشاريع مباشرة على Vercel.",
        "في EagleHit، كمطوّر واجهات React مبتدئ، بنيت تطبيق ويب عقارياً باستخدام React وTailwind CSS وRedux Toolkit وaxios وyup وformik.",
        "للشركات الصغيرة والمتاجر في مصر، أبني مواقع سريعة واحترافية — صفحات هبوط ومواقع شركات متكاملة ومتاجر إلكترونية — بالعربية والإنجليزية مع دعم كامل للاتجاه من اليمين إلى اليسار، ومبنية لتحويل الزوار إلى عملاء عبر واتساب.",
      ],
      buildTitle: "ما أبنيه",
      projectsTitle: "مشاريع مختارة",
      ctaButton: "ابدأ مشروعك",
    },
    footer: { left: "عبدالله أيمن · مطوّر واجهات أمامية", right: "مبني بـ Next.js وTailwind CSS", privacy: "الخصوصية", terms: "الشروط" },
    caseStudy: { back: "أعمال مختارة", liveDemo: "عرض مباشر", source: "الكود", sourcePrivate: "الكود خاص", repoPrivate: "المستودع خاص", allWork: "كل الأعمال" },
    notFound: {
      title: "هذه الصفحة غير موجودة",
      text: "قد يكون الرابط قديماً، أو العنوان مكتوباً خطأ. الأعمال وبيانات التواصل ما زالت في مكانها.",
      seeWork: "شاهد الأعمال", contact: "تواصل",
    },
    cv: {
      downloadPdf: "تحميل PDF",
      downloadNote: "صفحة واحدة، A4. هذا هو الملف الذي ترفقه مع طلب التوظيف.",
      profile: "الملف الشخصي",
      profileText: "مطوّر واجهات أمامية يركّز على بناء واجهات ويب نظيفة ومتجاوبة باستخدام React وNext.js وTypeScript وTailwind CSS، إلى جانب بكالوريوس علوم الحاسب (قيد الدراسة) في أكاديمية SHA. متمكّن من منظومة الواجهات الأمامية: معمارية قائمة على المكونات، وإدارة الحالة بـ Redux Toolkit، وربط REST APIs بـ Axios، ومعالجة النماذج والتحقق منها بـ React Hook Form وFormik وYup، وواجهات مبنية على Material UI وshadcn/ui، مع Git وGitHub للتحكم في الإصدارات. خبرة عملية في إطلاق ونشر مشاريع مباشرة على Vercel.",
      education: "التعليم", degree: "بكالوريوس علوم الحاسب", inProgress: "(قيد الدراسة)",
      skills: "المهارات",
      skillRows: [
        ["اللغات وأطر العمل", "HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS"],
        ["الحالة والبيانات", "Redux Toolkit, Axios, REST APIs"],
        ["النماذج والتحقق", "React Hook Form, Formik, Yup"],
        ["مكتبات الواجهة", "Material UI (MUI), shadcn/ui, Tailwind CSS"],
        ["الأدوات", "Git, GitHub"],
        ["المهارات الشخصية", "التواصل، حل المشكلات، العمل الجماعي، التكيّف"],
      ],
      experience: "الخبرة",
      jobTitle: "EagleHit — مطوّر واجهات React مبتدئ",
      jobBullet: "بنيت تطبيق ويب عقارياً باستخدام React وTailwind CSS وRedux Toolkit وaxios وyup وformik.",
      projects: "المشاريع", threeProjects: "ثلاثة مشاريع",
      liveOnVercel: "مباشر على Vercel", liveDemo: "عرض مباشر", source: "الكود", sourcePrivate: "الكود خاص",
      references: "المراجع", referenceRole: "، مهندس برمجيات ومؤسس Inorva",
      getInTouch: "تواصل معي",
      availabilityLine: "عن بُعد فقط، متاح فوراً.",
      email: "البريد الإلكتروني", phone: "الهاتف",
      projectLines: {
        primestep: [
          "متجر أحذية ثنائي اللغة في مصر، بالإنجليزية والعربية مع تخطيط من اليمين إلى اليسار.",
          "اختيار المقاس، وسلة شراء، وإتمام طلب عبر واتساب، منشور مباشرة على Vercel.",
        ],
        recipelab: [
          "تطبيق ويب لتصفح الوصفات وإدارتها، مبني بتركيز على واجهة نظيفة وتخطيط متجاوب.",
          "منشور مباشرة على Vercel، ويُظهر دورة بناء ونشر كاملة من البداية للنهاية.",
        ],
        bookify: [
          "تطبيق لاكتشاف الكتب وتنظيمها، مبني كمشروع React قائم على المكونات.",
          "منشور مباشرة على Vercel.",
        ],
      },
    },
    services: {
      eyebrow: "خدماتي",
      h1: "أبني مواقع سريعة واحترافية للشركات الصغيرة والمتاجر في مصر",
      lede: "سريع، شكله احترافي، ومبني ليحوّل الزوار لعملاء عبر واتساب.",
      startWhatsapp: "ابدأ مشروعك عبر واتساب",
      seePackages: "شوف الباقات",
      packagesTitle: "الباقات",
      packagesNote: "السعر حسب احتياج مشروعك — كلمني ونحدده مع بعض.",
      mostRequested: "الأكثر طلباً",
      delivery: "التسليم",
      orderPackage: "اطلب الباقة دي",
      workTitle: "شغل حقيقي", visitSite: "زيارة الموقع",
      howTitle: "إزاي بنشتغل؟",
      faqTitle: "أسئلة شائعة",
      formTitle: "جاهز نبدأ مشروعك؟",
      fullName: "الاسم بالكامل", namePlaceholder: "اسمك",
      whatsappNumber: "رقم واتساب",
      packageLabel: "الباقة",
      projectDetails: "تفاصيل المشروع", detailsPlaceholder: "احكيلي عن مشروعك...",
      sendWhatsapp: "إرسال عبر واتساب",
      groupDetails: "بياناتك", groupProject: "المشروع",
      detailsHint: "جملة أو جملتين كفاية",
      previewLabel: "معاينة رسالة واتساب", readyToSend: "جاهز للإرسال",
      formErrors: { name: "من فضلك اكتب اسمك.", phone: "اكتب رقم واتساب صحيح، مثل +20 100 123 4567.", pkg: "من فضلك اختر باقة." },
      backHome: "العودة للرئيسية →",
      waMessage: (name, phone, pkg, msg) => `السلام عليكم${name ? `، أنا ${name}` : ""}، ${pkg ? `مهتم بباقة ${pkg}.` : "عايز أبدأ مشروع."}${phone ? ` رقم واتساب: ${phone}.` : ""}${msg ? ` ${msg}` : ""}`,
      packages: [
        { name: "صفحة هبوط", sub: "موقع من صفحة واحدة", days: "٤–٥ أيام عمل", feats: ["صفحة واحدة احترافية لمنتجك أو خدمتك", "تصميم متجاوب مع كل الشاشات", "زر واتساب مباشر للطلبات", "سرعة تحميل عالية وتحسين محركات بحث أساسي"] },
        { name: "موقع شركة متكامل", sub: "موقع شركة كامل", days: "٧–١٠ أيام عمل", feats: ["صفحات متعددة: من نحن، خدماتنا، تواصل", "عربي وإنجليزي مع دعم RTL كامل", "لوحة تحكم لتعديل المحتوى بنفسك", "وضع ليلي ونهاري"] },
        { name: "متجر إلكتروني", sub: "متجر تجارة إلكترونية", days: "١٢–١٦ يوم عمل", feats: ["منتجات وتصنيفات وبحث وفلاتر", "سلة شراء وطلب عبر واتساب", "الدفع عند الاستلام", "لوحة تحكم للمنتجات والأسعار"] },
      ],
      work: [
        ["PRIME STEP", "متجر أحذية ثنائي اللغة مع سلة وطلب واتساب", "/primestep-hero.webp", "https://primestep-ashen.vercel.app/en"],
        ["RecipeLab", "بحث وصفات مع مفضلة وطبق عشوائي", "/recipelab-hero.png", "https://recipe-lab-eta.vercel.app/"],
        ["Bookify", "بحث كتب مع مكتبة شخصية محفوظة", "/bookify-hero.png", "https://bookify-two-psi.vercel.app/"],
      ],
      steps: [
        ["فهم المشروع", "نتكلم عن نشاطك وهدف الموقع والجمهور المستهدف."],
        ["الاتفاق والخطة", "نحدد الصفحات والمزايا والمدة والسعر قبل ما نبدأ."],
        ["تصميم الواجهة", "تشوف التصميم وتطلب تعديلاتك قبل البرمجة."],
        ["البرمجة والسرعة", "بناء الموقع بأحدث التقنيات واختباره على كل الشاشات."],
        ["الإطلاق والدعم", "نشر الموقع ومتابعة معاك بعد الإطلاق."],
      ],
      faqs: [
        ["هل السعر شامل الدومين والاستضافة؟", "السعر النهائي نتفق عليه حسب احتياجك، وأساعدك تختار الدومين والاستضافة المناسبين."],
        ["إزاي بيكون الدفع؟", "دفعة عند الاتفاق ودفعة عند الإطلاق، بالطريقة المناسبة ليك."],
        ["هل الموقع هيكون عربي وإنجليزي؟", "أيوه، أبني مواقع ثنائية اللغة مع دعم كامل للعربية RTL."],
        ["في دعم بعد الإطلاق؟", "أيوه، متابعة وتعديلات بسيطة بعد الإطلاق، وخطط صيانة حسب الحاجة."],
      ],
    },
  },
};

const LangContext = createContext({ lang: "en", setLang: () => {}, t: dict.en, prefix: "" });

// Cream wind streaks trailing behind the sweep line. Deterministic so server
// and client render the same field. Positions are in vw/vh so the field
// scales with the screen: the line's top sits at 60vw in the overlay snapshot
// and slants back 35vw by the bottom, and each streak ends just behind it.
const windParticles = (() => {
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  return Array.from({ length: 90 }, () => {
    const top = rand() * 100;
    const len = 3 + rand() * 8;
    const offset = 1 + rand() * 15;
    const lineX = 60 - 0.35 * top;
    return {
      top,
      len,
      left: lineX - offset - len,
      opacity: 0.15 + rand() * 0.6,
      height: rand() < 0.3 ? 3 : rand() < 0.6 ? 2 : 1,
      tilt: -4 - rand() * 8,
    };
  }).filter((p) => p.left > -2);
})();

// Load every weight of both languages' fonts. The Arabic font's
// unicode-range means an English page never downloads it (the preload
// is ignored), so without this the first switch to Arabic paints in a
// system fallback font and swaps to Readex Pro mid-sweep —
// the visible "font changing". Same in reverse for Inter/Space Grotesk/mono.
function loadLangFonts() {
  try {
    const cs = getComputedStyle(document.documentElement);
    const fam = (v) => cs.getPropertyValue(v).split(",")[0].trim();
    const ar = fam("--font-readex-pro");
    const sans = fam("--font-inter");
    const display = fam("--font-space-grotesk");
    const mono = fam("--font-jetbrains-mono");
    const jobs = [];
    if (ar) [400, 500, 600, 700].forEach((w) => jobs.push(document.fonts.load(`${w} 16px ${ar}`, "عبدالله أيمن")));
    if (sans) [400, 500, 600, 700].forEach((w) => jobs.push(document.fonts.load(`${w} 16px ${sans}`, "Abdallah Ayman")));
    if (display) [500, 600, 700].forEach((w) => jobs.push(document.fonts.load(`${w} 16px ${display}`, "Abdallah Ayman")));
    if (mono) [400, 500].forEach((w) => jobs.push(document.fonts.load(`${w} 11px ${mono}`, "WORK 2026")));
    return Promise.all(jobs).catch(() => {});
  } catch {
    return Promise.resolve();
  }
}


// Language switch happens client-side (pushState), so Next never
// re-renders the route metadata: without this the tab title, canonical
// and social card stay in the previous language after switching.
// Keep these in step with each route's server metadata.
const SITE = "https://portfolio-tau-coral-97.vercel.app";
const routeMeta = {
  "/": {
    en: ["Abdallah Ayman | Front-End Developer", "Abdallah Ayman is a front-end developer in Qalyub, Egypt, building web apps with React, Next.js and Tailwind CSS. Three live projects, with code where the repo is public."],
    ar: ["عبدالله أيمن | مطوّر واجهات أمامية", "مطوّر واجهات أمامية في قليوب، مصر، يبني تطبيقات ويب بـ React وNext.js وTailwind CSS."],
  },
  "/about": {
    en: ["About | Abdallah Ayman", "About Abdallah Ayman, front-end developer in Qalyub, Egypt: story, skills, selected projects, how he works and how to contact him."],
    ar: ["عني | عبدالله أيمن", "نبذة عن عبدالله أيمن، مطوّر واجهات أمامية في قليوب، مصر: قصته ومهاراته ومشاريعه المختارة وطريقة عمله ووسائل التواصل معه."],
  },
  "/services": {
    en: ["Services | Abdallah Ayman", "Fast, professional websites for small businesses and stores in Egypt — landing pages, business websites and online stores, ordered over WhatsApp."],
    ar: ["الخدمات | عبدالله أيمن", "مواقع سريعة واحترافية للشركات الصغيرة والمتاجر في مصر — صفحات هبوط ومواقع شركات ومتاجر إلكترونية، والطلب عبر واتساب."],
  },
  "/cv": {
    en: ["CV | Abdallah Ayman", "The CV of Abdallah Ayman, front-end developer in Qalyub, Egypt: profile, education, skills, experience and projects, with a PDF to download."],
    ar: ["السيرة الذاتية | عبدالله أيمن", "السيرة الذاتية لعبدالله أيمن، مطوّر واجهات أمامية في قليوب، مصر."],
  },
  "/privacy": {
    en: ["Privacy | Abdallah Ayman", "How this portfolio handles analytics, language storage and contact messages."],
    ar: ["الخصوصية | عبدالله أيمن", "كيف يتعامل هذا الموقع مع التحليلات وحفظ اللغة ورسائل التواصل."],
  },
  "/terms": {
    en: ["Terms | Abdallah Ayman", "Simple terms for using this portfolio and ordering a website."],
    ar: ["الشروط | عبدالله أيمن", "شروط بسيطة لاستخدام هذا الموقع وطلب موقع إلكتروني."],
  },
  "/work/primestep": {
    en: ["PRIME STEP | Abdallah Ayman", "PRIME STEP is a bilingual footwear store built for the Egyptian market."],
    ar: ["PRIME STEP | عبدالله أيمن", "PRIME STEP متجر أحذية ثنائي اللغة مبني للسوق المصري."],
  },
  "/work/recipelab": {
    en: ["RecipeLab | Abdallah Ayman", "RecipeLab is a recipe browser built on the Next.js App Router."],
    ar: ["RecipeLab | عبدالله أيمن", "RecipeLab متصفح وصفات مبني على Next.js App Router."],
  },
  "/work/bookify": {
    en: ["Bookify | Abdallah Ayman", "Bookify is a book search and library app built with React and Vite."],
    ar: ["Bookify | عبدالله أيمن", "Bookify تطبيق بحث عن الكتب ومكتبة مبني بـ React وVite."],
  },
};

function syncMetadata(next) {
  const base = window.location.pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const entry = routeMeta[base];
  if (!entry) return; // 404 etc. manage their own title
  const [title, description] = entry[next];
  const path = next === "ar" ? (base === "/" ? "/ar" : `/ar${base}`) : base;
  const url = SITE + path;
  document.title = title;
  const setMeta = (selector, attrs) => {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  };
  setMeta('meta[name="description"]', { name: "description", content: description });
  setMeta('meta[property="og:title"]', { property: "og:title", content: title });
  setMeta('meta[property="og:description"]', { property: "og:description", content: description });
  setMeta('meta[property="og:url"]', { property: "og:url", content: url });
  setMeta('meta[property="og:locale"]', { property: "og:locale", content: next === "ar" ? "ar_EG" : "en_US" });
  setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
  setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

export function LangProvider({ children, initialLang = "en" }) {
  const pathname = usePathname();
  // Server already rendered this language (see proxy + root layout),
  // so the first client paint matches — no flip on /ar.
  const [lang, setLangState] = useState(initialLang);
  const langRef = useRef(initialLang);
  const animatingRef = useRef(false);
  const fxRef = useRef(null);

  useEffect(() => {
    // The URL is the language: /ar... is Arabic, everything else is
    // English. A stored preference never overrides the address a
    // visitor (or a shared link) actually opened.
    const fromUrl = () =>
      window.location.pathname === "/ar" || window.location.pathname.startsWith("/ar/") ? "ar" : "en";
    const apply = () => {
      const next = fromUrl();
      langRef.current = next;
      document.documentElement.lang = next;
      document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
      syncMetadata(next);
      setLangState(next);
    };
    apply();
    // Back/forward after a language switch lands on the other
    // language's URL; follow it.
    window.addEventListener("popstate", apply);
    return () => window.removeEventListener("popstate", apply);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Warm both languages' fonts while the visitor reads, so switching
  // never swaps a fallback font for the real one mid-animation.
  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 600));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => loadLangFonts(), { timeout: 2500 });
    return () => cancel(id);
  }, []);

  const applyLang = (next) => {
    langRef.current = next;
    // Set dir/lang synchronously so a view-transition snapshot taken right
    // after this call already shows the flipped layout.
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    syncMetadata(next);
    setLangState(next);
    try {
      window.localStorage.setItem("portfolio-lang", next);
    } catch {}
  };

  const syncUrl = (next) => {
    const path = window.location.pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
    const target = next === "ar" ? (path === "/" ? "/ar" : `/ar${path}`) : path;
    window.history.pushState(null, "", target + window.location.search + window.location.hash);
  };

  const setLang = (next) => {
    if (next === langRef.current || animatingRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.visibilityState !== "visible") {
      applyLang(next);
      syncUrl(next);
      return;
    }
    // Manual clone sweep: view-transition snapshot capture paused ~400ms
    // before anything moved. Here the line starts instantly on the
    // compositor while a DOM clone of the old language is prepared, then
    // the clone clips away diagonally revealing the new language behind
    // the line. One pass, no flicker, no snapshot delay.
    animatingRef.current = true;
    const fx = fxRef.current;
    const DURATION = 700;
    const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";
    // Direction follows the target language: English (LTR) sweeps
    // top-left -> bottom-right; Arabic (RTL) sweeps top-right ->
    // bottom-left, with the wind trailing behind the mirrored line.
    const rtl = next === "ar";
    const dir = rtl ? -1 : 1;
    let lineAnim = null;
    if (fx) {
      fx.classList.add("is-armed");
      fx.classList.toggle("is-rtl", rtl);
      lineAnim = fx.animate(
        [
          { transform: `translateX(${-95 * dir}vw)`, opacity: 0 },
          { transform: `translateX(${-72 * dir}vw)`, opacity: 1, offset: 0.12 },
          { transform: `translateX(${52 * dir}vw)`, opacity: 1, offset: 0.85 },
          { transform: `translateX(${75 * dir}vw)`, opacity: 0 },
        ],
        { duration: DURATION, easing: EASING, fill: "both" },
      );
    }
    const oldDir = document.documentElement.dir || "ltr";
    const scrollY = window.scrollY;
    requestAnimationFrame(async () => {
      const clone = document.body.cloneNode(true);
      clone.querySelectorAll("script, iframe, .lang-sweep-fx").forEach((el) => el.remove());
      clone.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
      const wrap = document.createElement("div");
      wrap.setAttribute("aria-hidden", "true");
      // lang-clone-wrap + old dir freeze the clone's typography (see
      // globals.css) when html dir flips underneath it.
      wrap.className = "lang-clone-wrap";
      wrap.dir = oldDir;
      wrap.style.cssText = `position:fixed;inset:0;z-index:9998;overflow:hidden;pointer-events:none;background:#000;`;
      clone.style.cssText = `margin:0;width:${window.innerWidth}px;transform:translateY(${-scrollY}px);`;
      wrap.appendChild(clone);
      document.body.appendChild(wrap);
      // The clone covers the screen, so give the target language's
      // fonts a brief moment to arrive before it is revealed — no
      // fallback-font paint swapping to the real font mid-sweep.
      // Capped so a slow font never stalls the sweep; the clip syncs
      // to the line below either way.
      await Promise.race([
        loadLangFonts(),
        new Promise((r) => setTimeout(r, 350)),
      ]);
      // New language goes live underneath, already in place behind the line.
      flushSync(() => applyLang(next));
      window.scrollTo({ top: scrollY, behavior: "instant" });
      const clipAnim = wrap.animate(
        rtl
          ? [
              { clipPath: "polygon(135vw 0, 0 0, 0 100%, 170vw 100%)" },
              { clipPath: "polygon(-35vw 0, 0 0, 0 100%, 0 100%)" },
            ]
          : [
              { clipPath: "polygon(-35vw 0, 100vw 0, 100vw 100%, -70vw 100%)" },
              { clipPath: "polygon(135vw 0, 100vw 0, 100vw 100%, 100vw 100%)" },
            ],
        { duration: DURATION, easing: EASING, fill: "both" },
      );
      // Sync the reveal to the line, which started a frame earlier.
      if (lineAnim) clipAnim.currentTime = lineAnim.currentTime;
      const done = () => {
        syncUrl(next);
        wrap.remove();
        fx?.classList.remove("is-armed", "is-rtl");
        lineAnim?.cancel();
        animatingRef.current = false;
      };
      clipAnim.finished.then(done, done);
    });
    return;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: dict[lang] || dict.en, prefix: lang === "ar" ? "/ar" : "" }}>
      {children}
      <div ref={fxRef} className="lang-sweep-fx" aria-hidden="true">
       <div className="lang-sweep-inner">
        <span className="lang-sweep-glow" />
        {windParticles.map((p, i) => (
          <span
            key={i}
            className="lang-sweep-particle"
            style={{
              top: `${p.top}vh`,
              left: `${p.left}vw`,
              width: `${p.len}vw`,
              height: `${p.height}px`,
              opacity: p.opacity,
              transform: `rotate(${p.tilt}deg)`,
            }}
          />
        ))}
        <span className="lang-sweep-line" />
       </div>
      </div>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
