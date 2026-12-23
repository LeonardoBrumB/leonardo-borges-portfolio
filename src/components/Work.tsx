import Image from "next/image";
import { projects } from "@/config/site";
import Reveal from "@/components/Reveal";
import StackList from "@/components/StackList";

const out = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
);

export default function Work() {
  return (
    <section id="work" className="scroll-mt-16 border-t border-line bg-paper2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display max-w-3xl text-balance text-5xl font-semibold leading-none md:text-7xl">Selected work.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            Five concept projects, all live. Open them on your phone, tap through the booking and the cart, and see how they feel.
          </p>
        </Reveal>

        <StackList className="mt-16 space-y-6 lg:space-y-0">
          {projects.map((p, i) => (
            <li key={p.id} className="lg:sticky lg:pb-10" style={{ top: `${88 + i * 18}px` }}>
              <article className="card on-dark group grid overflow-hidden rounded-[28px] bg-ink text-paper lg:grid-cols-[1.35fr_1fr]">
                <a href={p.live} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="relative block overflow-hidden bg-black/40">
                  <Image src={p.img} alt="" width={2160} height={1350} className="shot h-full w-full object-cover object-top" sizes="(min-width: 1024px) 60vw, 100vw" />
                </a>
                <div className="info flex origin-left flex-col justify-between gap-8 p-7 md:p-10">
                  <div>
                    <p className="text-sm font-medium text-paper/60">{p.kind} · Concept project</p>
                    <h3 className="font-display mt-3 text-4xl font-semibold leading-none md:text-5xl">{p.name}</h3>
                    <p className="mt-5 leading-relaxed text-paper/75">{p.brief}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (<li key={t} className="rounded-full border border-paper/20 px-3 py-1 text-sm text-paper/80">{t}</li>))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-accent">View live site<span className="sr-only"> of {p.name}</span> {out}</a>
                    {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-line">Source code<span className="sr-only"> of {p.name}</span></a>}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </StackList>
      </div>
    </section>
  );
}
