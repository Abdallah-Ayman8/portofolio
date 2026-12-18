"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Every internal route is fetched once the page is idle, so a tap never waits
// on the network for a page the router has not seen yet.
const ROUTES = ["/cv", "/work/primestep", "/work/recipelab", "/work/bookify"];

export default function PrefetchRoutes() {
  const router = useRouter();

  useEffect(() => {
    const run = () => ROUTES.forEach((href) => router.prefetch(href));
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(run, 250);
    return () => clearTimeout(id);
  }, [router]);

  return null;
}
