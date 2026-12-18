"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// How long the filled state is held after a press that goes nowhere, so the
// fill finishes arriving and then sweeps back out instead of snapping away.
const HOLD_AFTER_RELEASE = 450;

// How long the fill stays put after an activation, in case the page it opens is
// slow or never actually replaces this one.
const HOLD_AFTER_ACTIVATION = 3000;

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

  // A plain release: hold the fill long enough to see it land, then let it go.
  const release = useCallback(() => {
    clearTimer();
    timer.current = setTimeout(() => setPressed(false), HOLD_AFTER_RELEASE);
  }, [clearTimer]);

  // The browser took the gesture over, which means it became a scroll or a long
  // press. That is not a press on this button, so the fill goes straight away.
  const cancel = useCallback(() => {
    clearTimer();
    setPressed(false);
  }, [clearTimer]);

  // The press turned into an activation, so the page is about to change. Keep
  // the button filled: a sweep back out here reads as "cancelled" while the
  // next page is loading.
  const activate = useCallback(() => {
    clearTimer();
    setPressed(true);
    // a download keeps you on this page, so it behaves like a plain press
    timer.current = setTimeout(
      () => setPressed(false),
      download ? HOLD_AFTER_RELEASE : HOLD_AFTER_ACTIVATION,
    );
  }, [clearTimer, download]);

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
      onPointerCancel={cancel}
      onPointerLeave={release}
      onClick={activate}
    >
      {children}
    </a>
  );
}
