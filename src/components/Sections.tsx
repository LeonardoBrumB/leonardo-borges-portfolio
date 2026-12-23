import { emailUrl, me, services, steps } from "@/config/site";
import ContactButton from "@/components/ContactButton";
import Reveal from "@/components/Reveal";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <h2 className="font-display max-w-3xl text-5xl font-semibold leading-none md:text-7xl">What I can build for you.</h2>
      </Reveal>
      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 90} className="h-full">
              <div className="h-full rounded-[24px] border border-line p-7 transition-colors hover:border-ink">
                <h3 className="font-display text-3xl font-semibold leading-tight">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-soft">{s.text}</p>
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
          <h2 className="font-display max-w-3xl text-5xl font-semibold leading-none md:text-7xl">How we work together.</h2>
        </Reveal>
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-ink pt-5">
              <Reveal delay={i * 90}>
                <span className="font-display text-lg font-semibold text-accent">{i + 1}</span>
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

export function Contact() {
  return (
    <section id="contact" className="on-dark scroll-mt-16 bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <h2 className="font-display text-5xl font-semibold leading-none md:text-8xl">Let us build yours.</h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-paper/75">
            Tell me about your business and what you want your website to do. You get a clear answer and a quote.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ContactButton className="btn btn-accent">Get a quote</ContactButton>
            <a href={emailUrl} className="btn btn-line">{me.email}</a>
          </div>
        </Reveal>
      </div>
      <div className="border-t border-paper/15">
        <p className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-sm text-paper/60 md:px-8">
          <span>{me.name} · {me.role} · {me.location}</span>
          <span>All showcased projects are concept work and not real businesses.</span>
        </p>
      </div>
    </section>
  );
}
