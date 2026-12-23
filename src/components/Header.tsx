import { me } from "@/config/site";
import ContactButton from "@/components/ContactButton";

export default function Header() {
  const [first, last] = me.name.split(" ");
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label={me.name} className="group/logo flex items-center gap-2.5">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-ink font-display text-[13px] font-bold tracking-tight text-paper transition-transform duration-500 group-hover/logo:rotate-[-12deg] group-hover/logo:bg-accent">LB</span>
          <span className="font-display text-xl leading-none">
            <span className="font-semibold">{first}</span>{" "}
            <span className="font-light italic tracking-tight text-soft transition-colors group-hover/logo:text-ink">{last}</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium text-soft md:flex">
          <a className="hover:text-ink" href="#work">Work</a>
          <a className="hover:text-ink" href="#services">Services</a>
          <a className="hover:text-ink" href="#process">Process</a>
          <a className="hover:text-ink" href="#contact">Contact</a>
        </nav>
        <ContactButton className="btn btn-ink !min-h-11 !px-5 text-sm">Get a quote</ContactButton>
      </div>
    </header>
  );
}
