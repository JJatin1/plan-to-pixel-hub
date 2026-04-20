import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Individuals & Creators",
    eyebrow: "Tier 01",
    price: "From $4.5k",
    desc: "For solo founders and creators who need to look serious from day one.",
    features: ["Logo & Brand Guidelines", "Single-page Web Design", "Digital Asset Kit", "2-week turnaround"],
    cta: "Start small",
    highlight: false,
  },
  {
    name: "Startups & SMBs",
    eyebrow: "Tier 02 — Most chosen",
    price: "From $24k",
    desc: "For growing teams that need a cohesive system across product and brand.",
    features: ["Full Brand Identity Suite", "Custom Web Development", "CMS Integration", "Quarterly design sprint"],
    cta: "Scale up",
    highlight: true,
  },
  {
    name: "Enterprise & Agencies",
    eyebrow: "Tier 03",
    price: "Bespoke",
    desc: "For organizations that need scalable architecture and a dedicated team.",
    features: ["Dedicated Design Retainer", "Complex Web Applications", "Full-stack Engineering", "SLA & dedicated PM"],
    cta: "Let's talk",
    highlight: false,
  },
];

export const Services = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} id="services" className="relative bg-background py-28 md:py-44 overflow-hidden">
      <motion.div
        style={{ x }}
        aria-hidden
        className="pointer-events-none absolute -top-20 left-0 right-0 font-display text-[18vw] leading-none whitespace-nowrap text-foreground/[0.04] tracking-tight select-none"
      >
        Services · Services · Services
      </motion.div>

      <div className="container relative">
        <div className="grid md:grid-cols-12 gap-12 mb-20 reveal">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              <span className="h-px w-10 bg-primary" />
              (002) — Services
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em] text-balance">
              Engagements scaled to <span className="italic font-light text-primary">your stage</span>.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 self-end text-muted-foreground text-lg text-pretty">
            Three transparent tiers. One uncompromising standard of craft. Every engagement
            starts with strategy and ends with measurable outcomes.
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {tiers.map((tier, i) => (
            <motion.article
              key={tier.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: tier.highlight ? -24 : -10 }}
              className={cn(
                "group relative flex flex-col rounded-3xl p-8 md:p-10 transition-colors duration-500",
                tier.highlight
                  ? "bg-ink text-ink-foreground shadow-elevated md:-translate-y-4"
                  : "bg-card border border-border hover:border-foreground/30"
              )}
              data-cursor={tier.cta}
            >
              {tier.highlight && (
                <div aria-hidden className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                  <div className="blob bg-primary/30 h-72 w-72 -top-24 -right-24" />
                </div>
              )}

              <div className={cn("relative flex items-center justify-between mb-10 font-mono text-[10px] uppercase tracking-[0.25em]", tier.highlight ? "text-primary-glow" : "text-muted-foreground")}>
                <span>{tier.eyebrow}</span>
                <span className={cn(tier.highlight ? "text-ink-foreground/60" : "text-foreground/60")}>{tier.price}</span>
              </div>

              <h3 className="relative font-display text-3xl md:text-4xl mb-4 leading-tight">{tier.name}</h3>
              <p className={cn("relative text-sm mb-10 leading-relaxed", tier.highlight ? "text-ink-foreground/70" : "text-muted-foreground")}>
                {tier.desc}
              </p>

              <ul className="relative space-y-3 text-sm mb-10 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 group/item">
                    <span className={cn("mt-2 h-px w-4 shrink-0 transition-all duration-500 group-hover/item:w-8", tier.highlight ? "bg-primary-glow" : "bg-foreground/40")} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "relative group/btn inline-flex items-center justify-between rounded-full px-6 py-4 text-sm font-medium transition-all duration-500",
                  tier.highlight
                    ? "bg-primary text-primary-foreground hover:bg-primary-glow"
                    : "bg-foreground text-background hover:bg-primary hover:text-primary-foreground"
                )}
              >
                {tier.cta}
                <span className="transition-transform duration-500 group-hover/btn:translate-x-1">→</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
