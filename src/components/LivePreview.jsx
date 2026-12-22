"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./Lang";

// The preview is a picture of the live site, not a window into it: the frame
// never takes the pointer or the keyboard, and one real link over the whole
// card carries the click, straight to the live project. That keeps the page's
// own scrolling, keeps the keyboard out of a foreign document, and keeps a
// screen reader on one page.
export default function LivePreview({
  src,
  title,
  href,
  poster,
  eager = false,
}) {
  const { t } = useLang();
  const wrapRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const [near, setNear] = useState(false);
  const [frame, setFrame] = useState({ scale: 0.45, width: 1280, height: 853 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const cw = el.clientWidth;
      const ch = el.clientHeight || cw * 0.66;
      // Narrow card (phone): render the site at a tablet-ish viewport
      // instead of full desktop, so preview text stays readable rather
      // than shrinking 1280px into ~340px. Card size itself unchanged.
      const width = cw < 480 ? 720 : cw < 700 ? 960 : 1280;
      const scale = cw / width;
      setFrame({ scale, width, height: Math.ceil(ch / scale) });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // If the frame never reports a load, drop the spinner and let the still
  // underneath stand in. The card is never a blank box and never a dead end.
  // Mount the live iframe only when the card approaches the viewport:
  // three embedded sites on first load was the heaviest thing on the page.
  useEffect(() => {
    const el = wrapRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near) return;
    const id = setTimeout(() => setGaveUp(true), 9000);
    return () => clearTimeout(id);
  }, [near]);

  return (
    <div ref={wrapRef} dir="ltr" className="absolute inset-0 overflow-hidden bg-[#241d17]">
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          sizes="(min-width: 1240px) 560px, (min-width: 640px) 45vw, calc(100vw - 52px)"
          loading={eager ? "eager" : "lazy"}
          className="object-cover object-left-top"
        />
      )}
      {near && <iframe
        src={src}
        title={t.work.livePreviewOf(title)}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className="absolute left-0 top-0 origin-top-left border-0"
        style={{
          width: frame.width,
          height: frame.height,
          transform: `scale(${frame.scale})`,
          opacity: loaded ? 1 : 0,
          transition: "opacity .5s ease",
        }}
      />}
      {near && !loaded && !gaveUp && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#1c1712]/70"
          role="status"
          aria-label={t.work.loadingPreviewOf(title)}
        >
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#4a3e34] border-t-[#d98a68] motion-reduce:animate-none" />
          <span className="mono-label text-[10px]">{t.work.loadingSite}</span>
        </div>
      )}
    </div>
  );
}
