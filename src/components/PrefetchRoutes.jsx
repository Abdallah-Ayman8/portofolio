"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Every internal route is fetched once the page is idle, so a tap never waits
// on the network for a page the router has not seen yet.
const ROUTES = ["/cv", "/work/primestep", "/work/recipelab", "/work/bookify"];

export default function PrefetchRoutes() {
  const router = useRouter();

  useEffect(() => {
    // Wait until the first load is over before fetching four routes: on a slow
    // connection the prefetch would otherwise compete with the page itself.
    let idle = 0;
    const run = () => ROUTES.forEach((href) => router.prefetch(href));
    const start = window.setTimeout(() => {
      idle = typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(run, { timeout: 2000 })
        : window.setTimeout(run, 300);
    }, 2000);
    return () => {
      window.clearTimeout(start);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
    };
  }, [router]);

  return null;
}
