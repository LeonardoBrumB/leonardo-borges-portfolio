import Image from "next/image";
import { me } from "@/config/site";
import ContactButton from "@/components/ContactButton";

const arrow = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-32">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-soft">
            <span className="dot-live size-2 rounded-full bg-accent" />
            Taking new projects
          </p>
          <h1 className="font-display mt-8 text-[clamp(3rem,8.4vw,7rem)] font-semibold leading-[0.95]">
            Websites that make people book, buy and trust.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-soft">
            I am {me.name}, a {me.role.toLowerCase()} in {me.location}. I build fast, good-looking sites and online booking for clinics, law firms, shops and small brands, for clients anywhere.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ContactButton className="btn btn-accent">Get a quote {arrow}</ContactButton>
            <a href="#work" className="btn btn-line">See my work</a>
          </div>
        </div>

        <div aria-hidden className="relative mx-auto h-[22rem] w-full max-w-xl sm:h-[28rem] lg:h-[34rem]">
          <div className="float absolute left-0 top-4 w-[78%] -rotate-3 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]">
            <Image src="/work/alba.jpg" alt="" width={2160} height={1350} priority className="h-auto w-full" />
          </div>
          <div className="float float-2 absolute right-0 top-[28%] w-[70%] rotate-2 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]">
            <Image src="/work/lumora.jpg" alt="" width={2160} height={1350} priority className="h-auto w-full" />
          </div>
          <div className="float float-3 absolute bottom-0 left-[8%] w-[62%] -rotate-1 overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_60px_-20px_rgba(18,18,18,0.35)]">
            <Image src="/work/dusk.jpg" alt="" width={2160} height={1350} className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
