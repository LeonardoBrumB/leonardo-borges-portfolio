import type { ReactNode } from "react";

/** Both languages are in the page; CSS shows the one chosen on <html data-lang>. */
export default function T({ en, pt }: { en: ReactNode; pt: ReactNode }) {
  return (
    <>
      <span className="l-en">{en}</span>
      <span className="l-pt" lang="pt-BR">{pt}</span>
    </>
  );
}
