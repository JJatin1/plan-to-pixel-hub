export const Footer = () => (
  <footer className="bg-ink text-ink-foreground border-t border-ink-foreground/10">
    <div className="container py-20">
      {/* Giant wordmark */}
      <div className="font-display text-[22vw] md:text-[18vw] leading-[0.85] tracking-[-0.04em] mb-16 text-balance">
        Meridian<span className="italic font-light text-primary">.</span>
      </div>

      <div className="grid md:grid-cols-12 gap-12 mb-16 pt-12 border-t border-ink-foreground/10">
        <div className="md:col-span-5">
          <p className="text-ink-foreground/60 max-w-sm leading-relaxed">
            A design & engineering practice building digital flagships for ambitious brands — from Stockholm to São Paulo.
          </p>
        </div>
        <FooterCol title="Studio" links={["Services", "Work", "Approach", "Journal"]} />
        <FooterCol title="Contact" links={["Get a quote", "hello@meridian.studio", "Careers", "Press kit"]} />
        <FooterCol title="Social" links={["Instagram", "LinkedIn", "Are.na", "Dribbble"]} />
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-ink-foreground/10 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/40">
        <div>©2012 — {new Date().getFullYear()} Meridian Studio</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Imprint</a>
        </div>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, links }: { title: string; links: string[] }) => (
  <div className="md:col-span-2">
    <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-foreground/40 mb-5">{title}</div>
    <ul className="space-y-3 text-sm">
      {links.map((l) => (
        <li key={l}>
          <a href="#" className="hover:text-primary transition-colors duration-300">{l}</a>
        </li>
      ))}
    </ul>
  </div>
);
