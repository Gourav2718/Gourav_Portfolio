// Ye helper mouse ke paas halka ambient glow move karta hai.
"use client";

import { useEffect } from "react";

export default function AmbientPointer() {
  useEffect(() => {
    let frame = 0;
    const move = (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
        frame = 0;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  return null;
}
