// Filled in once Abdallah confirms them. Empty strings are not rendered.
export const availability = {
  graduating: "", // e.g. "2028"
  arrangement: "Remote only",
  startDate: "Immediately",
};

export const projects = [
  {
    slug: "primestep",
    title: "PRIME STEP",
    tag: "Storefront",
    tagAr: "واجهة متجر",
    image: "/primestep-hero.webp",
    badge: "EN / AR · Cart · WhatsApp checkout",
    badgeAr: "عربي / إنجليزي · سلة · طلب واتساب",
    eager: true,
    demoUrl: "https://primestep-ashen.vercel.app/en",
    descriptionAr:
      "متجر أحذية ثنائي اللغة لمصر مع خلفية Sanity CMS: 20 منتجاً وتصنيفات وعلامات تخفيض ومحتوى ثنائي اللغة يُدار في Sanity Studio، وسلة Redux Toolkit، وشحن حسب المحافظة، ودفع عند الاستلام وطلب عبر واتساب — إنجليزية وعربية RTL، ووضع ليلي ونهاري، وخريطة موقع SEO وبيانات منظمة.",
    description:
      "Bilingual footwear store for Egypt with a Sanity CMS backend: 20 products, categories, sale flags and bilingual content managed in Sanity Studio, Redux Toolkit cart, governorate shipping, cash on delivery and WhatsApp checkout — English and Arabic RTL, dark/light mode, SEO sitemap and structured data.",
    stack: "Next.js · React · Redux Toolkit · Sanity CMS · Tailwind CSS · Vercel",
  },
  {
    slug: "recipelab",
    title: "RecipeLab",
    tag: "Recipe search",
    tagAr: "بحث وصفات",
    image: "/recipelab-hero.png",
    badge: "Search · Favourites · Random dish",
    badgeAr: "بحث · مفضلة · طبق عشوائي",
    demoUrl: "https://recipe-lab-eta.vercel.app/",
    sourceUrl: "https://github.com/Abdallah-Ayman8/RecipeLab",
    descriptionAr:
      "ابحث عن الوصفات بقائمة منسدلة مباشرة، واحفظ المفضلة في المتصفح، واسحب طبقاً عشوائياً عندما لا تستطيع أن تقرر.",
    description:
      "Search recipes with a live dropdown, save favourites in the browser, and pull a random dish when you cannot decide.",
    stack: "Next.js · Tailwind CSS · DummyJSON API",
  },
  {
    slug: "bookify",
    title: "Bookify",
    tag: "Book search",
    tagAr: "بحث كتب",
    image: "/bookify-hero.png",
    badge: "Search · Save · Discover",
    badgeAr: "بحث · حفظ · اكتشاف",
    demoUrl: "https://bookify-two-psi.vercel.app/search",
    sourceUrl: "https://github.com/Abdallah-Ayman8/Bookify",
    descriptionAr:
      "ابحث عن الكتب عبر Google Books API واحتفظ بمكتبة شخصية تبقى بعد تحديث الصفحة. الكتب المحفوظة تعيش في التخزين المحلي.",
    description:
      "Search books through the Google Books API and keep a personal library that survives a refresh. Saved books live in local storage.",
    stack: "React · Vite · Tailwind CSS · Google Books API",
  },
];
