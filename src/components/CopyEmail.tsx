"use client";

import { useState } from "react";
import T from "@/components/T";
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
      <span aria-live="polite">{state === "ok" ? <T en="Email copied" pt="E-mail copiado" /> : state === "fail" ? me.email : <T en="Copy email" pt="Copiar e-mail" />}</span>
    </button>
  );
}
