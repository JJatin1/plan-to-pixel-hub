import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

const links = [
  { href: "#services", label: "Services", n: "01" },
  { href: "#work", label: "Work", n: "02" },
  { href: "#approach", label: "Approach", n: "03" },
  { href: "#contact", label: "Contact", n: "04" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled ? "bg-ink/60 backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav className="container flex h-20 items-center justify-between text-ink-foreground">
        <a
          href="#"
          data-cursor="Home"
          className="flex items-center gap-2.5 font-display text-xl tracking-tight"
        >
          <span className="relative inline-flex h-3 w-3">
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-60" />
            <span className="relative h-3 w-3 rounded-full bg-primary" />
          </span>
          <span>Meridian<span className="italic font-light text-ink-foreground/60">/studio</span></span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative flex items-center gap-2 px-4 py-2 text-sm"
              >
                <span className="font-mono text-[10px] text-ink-foreground/40 group-hover:text-primary transition-colors">
                  {l.n}
                </span>
                <span className="relative">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Magnetic strength={0.25}>
          <a
            href="#contact"
            data-cursor="Inquire"
            className="group hidden md:inline-flex items-center gap-3 rounded-full border border-ink-foreground/20 bg-ink-foreground/5 backdrop-blur px-5 py-2.5 text-sm hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500"
          >
            <span className="relative h-1.5 w-1.5 rounded-full bg-primary group-hover:bg-primary-foreground" />
            Start a project
          </a>
        </Magnetic>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-ink-foreground/20"
          aria-label="Menu"
        >
          <span className={cn("block h-px w-4 bg-current transition-transform", open && "rotate-45 translate-y-px")} />
          <span className={cn("block h-px w-4 bg-current mt-1 transition-opacity", open && "opacity-0")} />
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink/95 backdrop-blur-xl border-t border-ink-foreground/10">
          <ul className="container py-6 space-y-3 text-ink-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center gap-3 py-2 font-display text-2xl">
                  <span className="font-mono text-xs text-primary">{l.n}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
