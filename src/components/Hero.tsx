import { Fragment } from "react";
import Image from "next/image";
import { me } from "@/config/site";
import ContactButton from "@/components/ContactButton";

const HEADLINE = "Websites built to turn visitors into customers.";

const arrow = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 md:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-32">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-soft">
            <span className="dot-live size-2 rounded-full bg-accent" />
            Taking new projects
          </p>
          <h1 data-no-fx className="font-display mt-6 text-balance text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.95]">
            {HEADLINE.split(" ").map((w, i) => (
              <Fragment key={i}>
                <span className="hw"><span style={{ animationDelay: `${i * 45}ms` }}>{w}</span></span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            I’m {me.name}, a {me.role.toLowerCase()} in {me.location}. I build fast, good-looking sites and online booking for clinics, law firms, shops and small brands, for clients anywhere.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactButton className="btn btn-accent">Get a quote {arrow}</ContactButton>
            <a href="#work" className="btn btn-line">See my work</a>
          </div>
        </div>

        <div aria-hidden className="relative mx-auto h-[22rem] w-full max-w-xl sm:h-[28rem] lg:h-[34rem]">
          <div className="float absolute left-0 top-4 w-[78%] -rotate-3 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]">
            <Image src="/work/alba.jpg" alt="" sizes="(min-width: 640px) 450px, 75vw" width={2160} height={1350} priority className="h-auto w-full" />
          </div>
          <div className="float float-2 absolute right-0 top-[28%] w-[70%] rotate-2 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]">
            <Image src="/work/lumora.jpg" alt="" sizes="(min-width: 640px) 405px, 68vw" width={2160} height={1350} priority className="h-auto w-full" />
          </div>
          <div className="float float-3 absolute bottom-0 left-[8%] w-[62%] -rotate-1 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]">
            <Image src="/work/dusk.jpg" alt="" sizes="(min-width: 640px) 360px, 60vw" width={2160} height={1350} className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
