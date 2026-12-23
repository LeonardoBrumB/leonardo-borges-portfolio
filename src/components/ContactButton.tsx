"use client";

import type { PointerEvent, ReactNode } from "react";

/** Magnetic button. Opens the single <ContactDialog /> mounted in the layout. */
export default function ContactButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - (r.left + r.width / 2)) / r.width) * 10}px, ${((e.clientY - (r.top + r.height / 2)) / r.height) * 8}px)`;
  };

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new Event("contact:open"))}
      onPointerMove={move}
      onPointerLeave={(e) => { e.currentTarget.style.transform = ""; }}
      className={className}
    >
      {children}
    </button>
  );
}
