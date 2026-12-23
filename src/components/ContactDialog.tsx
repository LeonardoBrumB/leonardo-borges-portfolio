"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { emailUrl, me, whatsappUrl } from "@/config/site";
import CopyEmail from "@/components/CopyEmail";

/** One dialog for the whole page, opened by any <ContactButton />. */
export default function ContactDialog() {
  const dlg = useRef<HTMLDialogElement>(null);
  const timer = useRef(0);
  const [going, setGoing] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const open = () => { if (!d.open) d.showModal(); lenis?.stop(); };
    const closed = () => { window.clearTimeout(timer.current); setGoing(false); lenis?.start(); };
    window.addEventListener("contact:open", open);
    d.addEventListener("close", closed);
    return () => { window.removeEventListener("contact:open", open); d.removeEventListener("close", closed); };
  }, [lenis]);

  // Show the message first, then open the tab. A tab opened right away would cover the page.
  // Keep the delay under 1 s: Safari blocks new tabs opened later than that after a click.
  const openWhatsApp = () => {
    if (going) return;
    setGoing(true);
    timer.current = window.setTimeout(() => {
      const w = window.open(whatsappUrl, "_blank");
      if (w) w.opener = null; else window.location.href = whatsappUrl;
      dlg.current?.close();
    }, 800);
  };

  return (
    <dialog
      ref={dlg}
      aria-labelledby="contact-title"
      data-lenis-prevent
      onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
      className="m-auto w-[min(92vw,30rem)] rounded-[28px] border border-line bg-paper p-0 text-ink shadow-[0_40px_80px_-20px_rgba(18,18,18,0.45)] backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-7 md:p-9">
        <div className="flex items-start justify-between gap-4">
          <h2 id="contact-title" data-no-fx className="font-display text-3xl sm:text-4xl font-semibold leading-none">How should we talk?</h2>
          <button type="button" onClick={() => dlg.current?.close()} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-ink">
            <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <p className="mt-4 leading-relaxed text-soft">Pick what is easiest. A short message is already written for you, so you only need to send it.</p>

        <div className="mt-7 grid gap-3">
          <button type="button" onClick={openWhatsApp} className="btn btn-accent relative w-full">
            <span aria-hidden={going} className={`transition-all duration-300 ${going ? "-translate-y-3 opacity-0" : ""}`}>WhatsApp</span>
            <span aria-hidden={!going} className={`absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300 ${going ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Opening WhatsApp…
            </span>
          </button>
          <div className="grid grid-cols-2 gap-3">
            <a href={emailUrl} className="btn btn-line">Email</a>
            <CopyEmail className="btn btn-line" />
          </div>
        </div>
        <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-soft">
          <span>{me.email}</span>
          <span className="whitespace-nowrap">{me.whatsappLabel}</span>
        </p>
      </div>
    </dialog>
  );
}
