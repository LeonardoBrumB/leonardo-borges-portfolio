"use client";

import type { FocusEvent, ReactNode } from "react";

/** Stacked cards cover each other. When a keyboard user tabs into a covered card, scroll back to it. */
export default function StackList({ children, className }: { children: ReactNode; className?: string }) {
  const onFocus = (e: FocusEvent<HTMLUListElement>) => {
    if (!e.target.matches(":focus-visible") || !window.matchMedia("(min-width: 1024px)").matches) return;
    const list = e.currentTarget;
    let y = list.getBoundingClientRect().top + window.scrollY;
    for (const li of Array.from(list.children) as HTMLElement[]) {
      if (li.contains(e.target)) {
        window.scrollTo({ top: y - parseFloat(getComputedStyle(li).top), behavior: "instant" });
        return;
      }
      y += li.offsetHeight;
    }
  };
  return <ul className={className} onFocus={onFocus}>{children}</ul>;
}
