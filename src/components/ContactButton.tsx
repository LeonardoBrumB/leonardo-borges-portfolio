"use client";

import { useEffect, useRef, useState } from "react";
import { emailUrl, me, whatsappUrl } from "@/config/site";

export default function ContactButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [going, setGoing] = useState(false);

  const move = (e: React.MouseEvent) => {
    const el = btn.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - (r.left + r.width / 2)) / r.width) * 10}px, ${((e.clientY - (r.top + r.height / 2)) / r.height) * 8}px)`;
  };
  const leave = () => { if (btn.current) btn.current.style.transform = ""; };

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => setGoing(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const openWhatsApp = () => {
    if (going) return;
    setGoing(true);
    const w = window.open("", "_blank");
    window.setTimeout(() => {
      if (w) { w.opener = null; w.location.href = whatsappUrl; } else { window.location.href = whatsappUrl; }
      dlg.current?.close();
    }, 1100);
  };

  return (
    <>
      <button ref={btn} type="button" onClick={() => dlg.current?.showModal()} onMouseMove={move} onMouseLeave={leave} className={`${className} transition-transform duration-200 ease-out`}>
        <span className="inline-flex items-center gap-2">{children}</span>
      </button>

      <dialog
        ref={dlg}
        aria-labelledby="contact-title"
        onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        className="m-auto w-[min(92vw,30rem)] rounded-[28px] border border-line bg-paper p-0 text-ink shadow-[0_40px_80px_-20px_rgba(18,18,18,0.45)] backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
      >
        <div className="p-7 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <h2 id="contact-title" className="font-display text-4xl font-semibold leading-none">How should we talk?</h2>
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-ink">
              <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <p className="mt-4 leading-relaxed text-soft">Pick what is easiest. A short message is already written for you, so you only need to send it.</p>

          <div className="mt-7 grid gap-3">
            <button type="button" onClick={openWhatsApp} className="btn btn-accent relative w-full">
              <span className={`transition-all duration-300 ${going ? "-translate-y-3 opacity-0" : ""}`}>WhatsApp</span>
              <span aria-hidden={!going} className={`absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300 ${going ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Opening WhatsApp…
              </span>
            </button>
            <a href={emailUrl} className="btn btn-line w-full">Email</a>
          </div>
          <p className="mt-5 text-sm text-soft">{me.email} · {me.whatsappLabel}</p>
        </div>
      </dialog>
    </>
  );
}
