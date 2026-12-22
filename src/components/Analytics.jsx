"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window === "undefined") return;
    const load = () => {
    if (!window.posthog) {
      const s = document.createElement("script");
      s.src = "https://us-assets.i.posthog.com/static/array.js";
      s.async = true;
      s.onload = () => {
        window.posthog.init("phc_y2DNiFwMbL2HoLgvuUvfzmBbwVSQYnSmkmSKqdvghkWS", {
          api_host: "https://us.i.posthog.com",
          autocapture: true,
          capture_pageview: true,
          capture_pageleave: true,
          disable_session_recording: false,
          disable_surveys: true,
          disable_web_experiments: true,
          session_recording: { maskAllInputs: true },
          persistence: "localStorage+cookie",
          loaded: (ph) => ph.register({ site: "portfolio" }),
        });
      };
      document.head.appendChild(s);
    }
    };
    // PostHog is ~370KB: keep it off the critical path. Load when the
    // browser is idle (or on first interaction), pageview still captured.
    let idle = 0;
    const timer = setTimeout(() => {
      idle = window.requestIdleCallback ? requestIdleCallback(load,{timeout:3000}) : (load(),0);
    }, 2500);
    const kick = () => { clearTimeout(timer); load(); };
    addEventListener("pointerdown", kick, { once:true, passive:true });
    addEventListener("keydown", kick, { once:true });
    const depths = new Set();
    const onScroll = () => {
      const h = document.documentElement;
      const pct = Math.round(((h.scrollTop + innerHeight) / h.scrollHeight) * 100);
      [25, 50, 75, 100].forEach((d) => {
        if (pct >= d && !depths.has(d)) {
          depths.add(d);
          window.posthog?.capture?.("scroll_depth", { site: "portfolio", depth: d, path: location.pathname });
        }
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); clearTimeout(timer); if(idle) cancelIdleCallback(idle); };
  }, []);
  useEffect(() => {
    window.posthog?.capture?.("$pageview", { site: "portfolio" });
  }, [pathname]);
  return null;
}
