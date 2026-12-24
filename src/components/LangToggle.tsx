"use client";

import { useEffect, useState } from "react";

type Lang = "en" | "pt";

function apply(lang: Lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
}

export default function LangToggle() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    let saved: string | null = new URLSearchParams(window.location.search).get("lang");
    try { saved = saved ?? localStorage.getItem("lang"); } catch {}
    if (saved === "pt") { apply("pt"); setLang("pt"); }
  }, []);

  const choose = (next: Lang) => {
    if (next === lang) return;
    apply(next);
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
    // replay the title wipe in the new language
    document.querySelectorAll<HTMLElement>(".hero-wipe").forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });
    window.dispatchEvent(new Event("langswitch"));
  };

  return (
    <div role="group" aria-label="Language" translate="no" className="flex shrink-0 rounded-full border border-line p-0.5">
      {(["en", "pt"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => choose(l)}
          className={`min-h-10 min-w-10 cursor-pointer rounded-full px-2 text-xs font-semibold uppercase ${lang === l ? "bg-ink text-paper" : "text-soft hover:text-ink"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
