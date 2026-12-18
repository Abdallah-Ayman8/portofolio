"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
  const wrapRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / 1280);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // If the frame never reports a load, drop the spinner and let the still
  // underneath stand in. The card is never a blank box and never a dead end.
  useEffect(() => {
    const id = setTimeout(() => setGaveUp(true), 9000);
    return () => clearTimeout(id);
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden bg-[#0b0806]">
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
      <iframe
        src={src}
        title={`Live preview of ${title}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        onLoad={() => setLoaded(true)}
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
        style={{
          width: 1280,
          height: 853,
          transform: `scale(${scale})`,
          opacity: loaded ? 1 : 0,
          transition: "opacity .5s ease",
        }}
      />
      {!loaded && !gaveUp && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0f0b09]/70"
          role="status"
          aria-label={`Loading live preview of ${title}`}
        >
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#3a332e] border-t-[#ff6a2b] motion-reduce:animate-none" />
          <span className="mono-label text-[10px]">Loading live site…</span>
        </div>
      )}
      <Link
        href={href}
        aria-label={`${title}: open the live site`}
        className="absolute inset-0 z-20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6a2b]"
      />
    </div>
  );
}
