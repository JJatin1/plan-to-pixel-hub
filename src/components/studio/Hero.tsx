import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-ink text-ink-foreground grain">
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />

      <div className="container relative pb-20 pt-40 md:pb-28 md:pt-44">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-foreground/60 mb-8 animate-fade-up">
          <span className="h-px w-10 bg-primary-glow" />
          A design & engineering studio
        </div>
        <h1 className="font-display text-balance text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight max-w-5xl animate-fade-up">
          Scalable design & web architecture for{" "}
          <span className="italic text-primary-glow">global brands</span>.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-ink-foreground/70 animate-fade-up" style={{ animationDelay: "120ms" }}>
          From solo founders to enterprise teams, we build digital experiences and brand
          identities that drive emotion — and convert.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: "240ms" }}>
          <a
            href="#services"
            className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium shadow-glow hover:bg-primary-glow transition-all duration-500"
          >
            View pricing tiers
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-3 rounded-full border border-ink-foreground/20 px-7 py-3.5 text-sm hover:border-ink-foreground/60 transition-colors duration-300"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-foreground/10">▶</span>
            Play showreel
          </a>
        </div>

        <div className="mt-20 flex items-end justify-between gap-8 border-t border-ink-foreground/10 pt-8 text-sm">
          <div>
            <div className="font-display text-3xl">14<span className="text-primary-glow">+</span></div>
            <div className="text-ink-foreground/60">Years crafting brands</div>
          </div>
          <div className="hidden md:block">
            <div className="font-display text-3xl">220</div>
            <div className="text-ink-foreground/60">Shipped projects</div>
          </div>
          <div className="hidden md:block">
            <div className="font-display text-3xl">38</div>
            <div className="text-ink-foreground/60">Countries served</div>
          </div>
          <div className="text-ink-foreground/60 max-w-[18ch] text-right">
            Scroll to explore the studio ↓
          </div>
        </div>
      </div>
    </section>
  );
};
