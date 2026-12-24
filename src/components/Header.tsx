import { me } from "@/config/site";
import T from "@/components/T";
import LangToggle from "@/components/LangToggle";
import ContactButton from "@/components/ContactButton";

export default function Header() {
  const [first, last] = me.name.split(" ");
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 md:px-8">
        <a href="/#top" aria-label={`LB ${me.name}`} className="group/logo flex min-h-11 items-center gap-2 sm:gap-2.5">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-ink font-display text-[13px] font-bold tracking-tight text-paper transition-transform duration-500 group-hover/logo:rotate-[-12deg] group-hover/logo:bg-accent">LB</span>
          <span className="hidden font-display text-lg leading-none min-[430px]:inline sm:text-xl">
            <span className="font-semibold">{first}</span>{" "}
            <span className="font-light italic tracking-tight text-soft transition-colors group-hover/logo:text-ink">{last}</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium text-soft md:flex">
          <a className="inline-flex min-h-11 items-center hover:text-ink" href="/#work"><T en="Work" pt="Projetos" /></a>
          <a className="inline-flex min-h-11 items-center hover:text-ink" href="/#services"><T en="Services" pt="Serviços" /></a>
          <a className="inline-flex min-h-11 items-center hover:text-ink" href="/#process"><T en="Process" pt="Processo" /></a>
          <a className="inline-flex min-h-11 items-center hover:text-ink" href="/#about"><T en="About" pt="Sobre" /></a>
        </nav>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ContactButton className="btn btn-ink !min-h-11 !px-4 text-sm whitespace-nowrap sm:!px-5"><T en="Get a quote" pt="Orçamento" /></ContactButton>
        </div>
      </div>
    </header>
  );
}
