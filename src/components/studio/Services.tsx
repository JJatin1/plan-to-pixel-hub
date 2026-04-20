import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Individuals & Creators",
    eyebrow: "Tier 01",
    desc: "For solo entrepreneurs needing rapid, high-quality assets.",
    features: ["Logo & Brand Guidelines", "Single-page Web Design", "Digital Asset Creation", "2-week turnaround"],
    cta: "Start small",
    highlight: false,
  },
  {
    name: "Startups & SMBs",
    eyebrow: "Tier 02 — Most chosen",
    desc: "For growing businesses needing a cohesive digital presence.",
    features: ["Full Brand Identity Suite", "Custom Web Development", "CMS Integration", "Quarterly design sprint"],
    cta: "Scale up",
    highlight: true,
  },
  {
    name: "Enterprise & Agencies",
    eyebrow: "Tier 03",
    desc: "For large organizations requiring scalable architecture and ongoing support.",
    features: ["Dedicated Design Retainers", "Complex Web Applications", "Full-stack Development", "SLA & dedicated PM"],
    cta: "Let's talk",
    highlight: false,
  },
];

export const Services = () => {
  return (
    <section id="services" className="container py-28 md:py-40">
      <div className="grid md:grid-cols-12 gap-12 mb-16 reveal">
        <div className="md:col-span-5">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            ◆ Services
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1] tracking-tight text-balance">
            Engagements scaled to <em className="text-primary not-italic">your stage</em>.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 self-end text-muted-foreground text-lg">
          Three transparent tiers. One uncompromising standard of craft. Every engagement
          starts with strategy and ends with measurable outcomes.
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((tier, i) => (
          <article
            key={tier.name}
            className={cn(
              "reveal group relative flex flex-col rounded-2xl border p-8 md:p-10 transition-all duration-500",
              tier.highlight
                ? "bg-ink text-ink-foreground border-ink shadow-elevated md:-translate-y-4"
                : "bg-card border-border hover:border-foreground/40 hover:-translate-y-1"
            )}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className={cn("text-xs uppercase tracking-[0.2em] mb-8", tier.highlight ? "text-primary-glow" : "text-muted-foreground")}>
              {tier.eyebrow}
            </div>
            <h3 className="font-display text-3xl mb-3">{tier.name}</h3>
            <p className={cn("text-sm mb-8", tier.highlight ? "text-ink-foreground/70" : "text-muted-foreground")}>
              {tier.desc}
            </p>
            <ul className="space-y-3 text-sm mb-10 flex-1">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className={cn("mt-1.5 h-1 w-3 shrink-0", tier.highlight ? "bg-primary-glow" : "bg-foreground")} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={cn(
                "group/btn inline-flex items-center justify-between rounded-full px-6 py-3 text-sm font-medium transition-all duration-500",
                tier.highlight
                  ? "bg-primary text-primary-foreground hover:bg-primary-glow"
                  : "bg-foreground text-background hover:bg-primary hover:text-primary-foreground"
              )}
            >
              {tier.cta}
              <span className="transition-transform duration-500 group-hover/btn:translate-x-1">→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};
