const base = "https://portfolio-tau-coral-97.vercel.app";
const paths = ["", "/about", "/services", "/cv", "/work/primestep", "/work/recipelab", "/work/bookify", "/privacy", "/terms"];

export default function sitemap() {
  return paths.flatMap((path) => {
    const en = `${base}${path || "/"}`;
    const ar = `${base}/ar${path}`;
    const alternates = { languages: { en, ar, "x-default": en } };
    return [
      { url: en, changeFrequency: "monthly", priority: path === "" ? 1 : 0.8, alternates },
      { url: ar, changeFrequency: "monthly", priority: path === "" ? 0.9 : 0.7, alternates },
    ];
  });
}
