"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// How long the filled state is held after the finger or button lifts, so the
// fill finishes arriving and then sweeps back out instead of snapping away.
const HOLD_AFTER_RELEASE = 450;

// The card CTA. Hover fills it on a pointer device; a press or a tap fills it
// the same way, and the fill holds through the release so the sweep is seen.
export default function CardAction({
  href,
  className,
  children,
  ariaLabel,
  title,
  download,
}) {
  const [pressed, setPressed] = useState(false);
  const timer = useRef(null);

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const press = useCallback(() => {
    clearTimer();
    setPressed(true);
  }, [clearTimer]);

  const release = useCallback(() => {
    clearTimer();
    timer.current = setTimeout(() => setPressed(false), HOLD_AFTER_RELEASE);
  }, [clearTimer]);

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
      onPointerDown={(event) => {
        if (event.button === 0 || event.pointerType !== "mouse") press();
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
    >
      {children}
    </a>
  );
}
