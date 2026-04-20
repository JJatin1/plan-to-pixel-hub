const principles = [
  {
    n: "01",
    title: "Strategy precedes pixels",
    body: "Every engagement begins with a discovery sprint. We map business objectives, audience tensions, and competitive whitespace before a single artboard opens.",
  },
  {
    n: "02",
    title: "Data-informed, taste-led",
    body: "We pair quantitative research with senior creative judgment. Numbers reveal where to look; taste decides what to make.",
  },
  {
    n: "03",
    title: "The intersection of art & engineering",
    body: "Design and code share one language in our studio. Prototypes ship in production stacks, not Figma frames.",
  },
  {
    n: "04",
    title: "Built to scale with you",
    body: "Identity systems, design tokens, and component libraries that compound — from your first landing page to your hundredth.",
  },
];

export const Approach = () => (
  <section id="approach" className="container py-28 md:py-40">
    <div className="grid md:grid-cols-12 gap-12 mb-20 reveal">
      <div className="md:col-span-5">
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
          ◆ Studio philosophy
        </div>
        <h2 className="font-display text-4xl md:text-6xl leading-[1] tracking-tight text-balance">
          A practice, not a <em className="text-primary not-italic">production line</em>.
        </h2>
      </div>
      <div className="md:col-span-6 md:col-start-7 self-end text-muted-foreground text-lg">
        We work with a small number of clients each year. That deliberate cap is what lets
        us go deeper — and is exactly why our work doesn't look like everyone else's.
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
      {principles.map((p, i) => (
        <div
          key={p.n}
          className="reveal bg-background p-10 md:p-14 group hover:bg-secondary/50 transition-colors duration-500"
          style={{ transitionDelay: `${i * 80}ms` }}
        >
          <div className="flex items-baseline justify-between mb-8">
            <span className="font-display text-5xl text-muted-foreground/40">{p.n}</span>
            <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500">→</span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl mb-4 text-balance">{p.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{p.body}</p>
        </div>
      ))}
    </div>
  </section>
);
