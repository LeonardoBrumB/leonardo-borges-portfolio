"use client";

import { useState } from "react";
import { me } from "@/config/site";

export default function CopyEmail({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setState("ok");
    } catch {
      setState("fail");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{state === "ok" ? "Email copied" : state === "fail" ? me.email : "Copy email"}</span>
    </button>
  );
}
