import Image from "next/image";
import { emailUrl, faqs, me, services, steps } from "@/config/site";
import ContactButton from "@/components/ContactButton";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";

const h2 = "font-display max-w-3xl text-balance text-5xl font-semibold leading-none md:text-7xl";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <h2 className={h2}>What I can build for you.</h2>
      </Reveal>
      <ul className="mt-14 border-b border-line">
        {services.map((s) => (
          <li key={s.title} className="group border-t border-line">
            <Reveal>
              <div className="grid items-center gap-6 py-8 lg:grid-cols-[1fr_1.1fr_300px] lg:gap-10">
                <h3 className="font-display text-balance text-3xl font-semibold leading-tight md:text-4xl">{s.title}</h3>
                <p className="leading-relaxed text-soft">{s.text}</p>
                <div className="overflow-hidden rounded-2xl border border-line">
                  <Image src={s.img} alt="" width={2160} height={1350} sizes="(min-width: 1024px) 300px, 100vw" className="shot h-auto w-full" />
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-soft">Every project is quoted after we talk, so you pay for what you actually need.</p>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="scroll-mt-16 border-t border-line bg-paper2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className={h2}>How we work together.</h2>
        </Reveal>
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-ink pt-5">
              <Reveal delay={i * 90}>
                <span className="font-display text-lg font-semibold text-accent-deep">{i + 1}</span>
                <h3 className="font-display mt-2 text-3xl font-semibold">{t}</h3>
                <p className="mt-3 leading-relaxed text-soft">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <div className={`grid items-center gap-12 ${me.photo ? "md:grid-cols-[1fr_280px]" : ""}`}>
        <Reveal>
          <h2 className={h2}>Who you’ll work with.</h2>
          <div className="mt-8 max-w-2xl space-y-4 text-xl leading-relaxed text-soft">
            {me.about.map((p) => (<p key={p}>{p}</p>))}
          </div>
        </Reveal>
        {me.photo && (
          <Image src={me.photo} alt={`Portrait of ${me.name}`} width={800} height={1000} sizes="280px" className="aspect-[4/5] w-full max-w-[220px] rounded-[24px] object-cover md:max-w-[280px]" />
        )}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-line bg-paper2 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className={h2}>Before you ask.</h2>
        </Reveal>
        <div className="border-b border-line">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-t border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className="text-2xl font-normal text-accent-deep transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-soft">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="on-dark scroll-mt-16 bg-accent text-white">
      <div className="mx-auto max-w-5xl px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <h2 className="font-display text-balance text-5xl font-semibold leading-none md:text-8xl">Let’s build yours.</h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed">
            Tell me about your business and what you want your website to do. You get a clear answer and a quote.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ContactButton className="btn bg-white text-ink">Get a quote</ContactButton>
            <a href={emailUrl} className="btn btn-line">Send an email</a>
            <CopyEmail className="btn btn-line" />
          </div>
          <p className="mt-6">{me.email}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <p className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-sm text-paper/60 md:px-8">
        <span>{me.name} · {me.role} · {me.location}</span>
        <span>All showcased projects are concept work and not real businesses.</span>
      </p>
    </footer>
  );
}
