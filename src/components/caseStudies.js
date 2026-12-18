// Case studies: the problem and what was built. Deliberately no "what I would
// change" section until Abdallah writes or approves those words himself.

export const caseStudies = {
  primestep: {
    title: "PRIME STEP",
    tag: "Storefront",
    stack: "Next.js · React · Redux Toolkit · Sanity CMS · Tailwind CSS · Vercel",
    intro:
      "PRIME STEP is a bilingual footwear store built for the Egyptian market. The same page has to work in English and in Arabic, and Arabic means right to left, not just different words.",
    body: [
      "The site ships both locales, switches with a link in the header, and sets the document direction so the layout mirrors instead of breaking. A theme toggle moves the storefront between light and dark.",
      "The backend is Sanity CMS: products, categories, prices, sizes, stock and sale flags are managed in Sanity Studio with bilingual EN/AR fields and served through GROQ queries with server caching, so the catalog updates without a redeploy. Product pages carry size selection, the Redux Toolkit cart persists in the browser, and checkout calculates governorate shipping with cash on delivery, finishing in a WhatsApp message with the full order written out.",
    ],
  },
  recipelab: {
    title: "RecipeLab",
    tag: "Recipe search",
    stack: "Next.js · Tailwind CSS · DummyJSON API",
    intro:
      "RecipeLab is a recipe browser built on the Next.js App Router. A recipe site needs three things a single-page app hides: a list, a page for each item, and somewhere to keep the ones you like. That is three routes and three kinds of data fetching.",
    body: [
      "The home page and the collections page are server components that fetch from DummyJSON, so the HTML arrives with recipes in it instead of an empty box. Every recipe has its own URL at /recipes/<slug>, built from the recipe name, and the detail page shows the ingredients and the instructions.",
      "Search is the only part that runs in the browser: it fetches as you type and lists the results in a dropdown that links straight to a recipe. Favourites are ids in localStorage behind a small module that adds, removes and checks them, so saving works without an account or a database. “Surprise me” pulls a random recipe into a dialog, and page changes animate through app/template.jsx with Framer Motion.",
    ],
  },
  bookify: {
    title: "Bookify",
    tag: "Book search",
    stack: "React · Vite · Tailwind CSS · Google Books API",
    intro:
      "Bookify is a book search and library app built with React and Vite. It has three screens, Home, Search and Library, and a sidebar that keeps the saved-book count in view wherever you are.",
    body: [
      "All the state lives in one provider: the current query, the results, the loading flag, the book selected for the modal, and the saved list. Search calls the Google Books API and renders covers, authors and descriptions, and a book opens in a modal for the long description.",
      "Saving writes to localStorage, and an effect keeps storage in step with state, so the library survives a refresh. Page transitions are Motion, and the layout is Tailwind with a fixed sidebar on desktop.",
    ],
  },
};

export const caseStudySlugs = Object.keys(caseStudies);
