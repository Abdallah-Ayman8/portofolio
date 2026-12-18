"use client";

import { useState } from "react";

// The card CTA. Hover fills it on a pointer device; on a touch screen there is
// no hover, so a press fills it for as long as the finger is down and the fill
// sweeps back out when the finger lifts.
export default function CardAction({
  href,
  className,
  children,
  ariaLabel,
  title,
  download,
}) {
  const [pressed, setPressed] = useState(false);
  const classes = pressed ? `${className} is-pressed` : className;

  if (!href) {
    return (
      <span className={classes} title={title}>
        {children}
      </span>
    );
  }

  return (
    <a
      className={classes}
      href={href}
      aria-label={ariaLabel}
      download={download}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onTouchCancel={() => setPressed(false)}
    >
      {children}
    </a>
  );
}
