"use client";

import { useEffect, useRef, useState } from "react";

export default function LivePreview({ src, title }) {
  const wrapRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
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

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden bg-[#0b0806]">
      {!loaded && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#14100d]"
          role="status"
          aria-label={`Loading live preview of ${title}`}
        >
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#3a332e] border-t-[#ff6a2b]" />
          <span className="mono-label text-[10px]">Loading live site…</span>
        </div>
      )}
      <iframe
        src={src}
        title={`Live preview of ${title}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
        style={{
          width: 1280,
          height: 853,
          transform: `scale(${scale})`,
          opacity: loaded ? 1 : 0,
          transition: "opacity .5s ease",
        }}
      />
    </div>
  );
}
