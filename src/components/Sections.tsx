import Image from "next/image";
import { emailUrl, emailUrlPt, faqs, me, services, steps } from "@/config/site";
import T from "@/components/T";
import { aboutPt, faqsPt, servicesPt, stepsPt } from "@/config/pt";
import ContactButton from "@/components/ContactButton";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";

const h2 = "font-display max-w-3xl text-balance text-5xl font-semibold leading-none md:text-7xl";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <h2 className={h2}><T en="What I can build for you." pt="O que posso construir para você." /></h2>
      </Reveal>
      <ul className="mt-14 border-b border-line">
        {services.map((s, i) => (
          <li key={s.title} className="group border-t border-line">
            <Reveal>
              <div className="grid items-center gap-6 py-8 lg:grid-cols-[1fr_1.1fr_300px] lg:gap-10">
                <h3 className="font-display text-balance text-3xl font-semibold leading-tight md:text-4xl"><T en={s.title} pt={servicesPt[i].title} /></h3>
                <p className="leading-relaxed text-soft"><T en={s.text} pt={servicesPt[i].text} /></p>
                <div className="overflow-hidden rounded-2xl border border-line">
                  <Image src={s.img} alt="" width={2160} height={1350} sizes="(min-width: 1024px) 300px, 100vw" className="shot h-auto w-full" />
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-soft"><T en="Every project is quoted after we talk, so you pay for what you actually need." pt="Cada projeto é orçado depois que conversamos, assim você paga pelo que realmente precisa." /></p>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="scroll-mt-16 border-t border-line bg-paper2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className={h2}><T en="How we work together." pt="Como trabalhamos juntos." /></h2>
        </Reveal>
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-ink pt-5">
              <Reveal delay={i * 90}>
                <span className="font-display text-lg font-semibold text-accent-deep">{i + 1}</span>
                <h3 className="font-display mt-2 text-3xl font-semibold"><T en={t} pt={stepsPt[i][0]} /></h3>
                <p className="mt-3 leading-relaxed text-soft"><T en={d} pt={stepsPt[i][1]} /></p>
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
          <h2 className={h2}><T en="Who you'll work with." pt="Com quem você vai trabalhar." /></h2>
          <div className="mt-8 max-w-2xl space-y-4 text-xl leading-relaxed text-soft">
            {me.about.map((p, i) => (<p key={p}><T en={p} pt={aboutPt[i]} /></p>))}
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
          <h2 className={h2}><T en="Before you ask." pt="Antes que você pergunte." /></h2>
        </Reveal>
        <div className="border-b border-line">
          {faqs.map(([q, a], i) => (
            <details key={q} className="group border-t border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                <span><T en={q} pt={faqsPt[i][0]} /></span>
                <span aria-hidden className="text-2xl font-normal text-accent-deep transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-soft"><T en={a} pt={faqsPt[i][1]} /></p>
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
          <h2 className="font-display text-balance text-5xl font-semibold leading-none md:text-8xl"><T en="Let's build yours." pt="Vamos construir o seu." /></h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed">
            <T en="Tell me about your business and what you want your website to do. You get a clear answer and a quote." pt="Me conte sobre o seu negócio e o que você quer que o site faça. Você recebe uma resposta clara e um orçamento." />
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ContactButton className="btn bg-white text-ink"><T en="Get a quote" pt="Pedir orçamento" /></ContactButton>
            <a href={emailUrl} className="btn btn-line l-en">Send an email</a>
            <a href={emailUrlPt} className="btn btn-line l-pt">Enviar um e-mail</a>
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
        <span>{me.name} · <T en={me.role} pt="Web designer e desenvolvedor" /> · {me.location}</span>
        <span><T en="All showcased projects are concept work and not real businesses." pt="Todos os projetos mostrados são conceitos e não são empresas reais." /></span>
      </p>
    </footer>
  );
}
