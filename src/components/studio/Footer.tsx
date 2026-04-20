export const Footer = () => (
  <footer className="bg-background border-t border-border">
    <div className="container py-16">
      <div className="grid md:grid-cols-12 gap-12 mb-16">
        <div className="md:col-span-5">
          <a href="#" className="flex items-center gap-2 font-display text-2xl tracking-tight mb-4">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" />
            Meridian.studio
          </a>
          <p className="text-muted-foreground max-w-sm">
            A design & engineering practice building digital flagships for ambitious brands —
            from Stockholm to São Paulo.
          </p>
        </div>
        <FooterCol title="Studio" links={["Services", "Work", "Approach", "Journal"]} />
        <FooterCol title="Contact" links={["Get a quote", "hello@meridian.studio", "Careers", "Press kit"]} />
        <FooterCol title="Social" links={["Instagram", "LinkedIn", "Are.na", "Dribbble"]} />
      </div>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Meridian Studio. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors">Imprint</a>
        </div>
      </div>
    </div>
  </footer>
);

const FooterCol = ({ title, links }: { title: string; links: string[] }) => (
  <div className="md:col-span-2">
    <div className="text-xs uppercase tracking-[0.2em] text-foreground mb-4">{title}</div>
    <ul className="space-y-2 text-sm text-muted-foreground">
      {links.map((l) => (
        <li key={l}>
          <a href="#" className="hover:text-foreground transition-colors duration-300">{l}</a>
        </li>
      ))}
    </ul>
  </div>
);
