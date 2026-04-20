import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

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
    title: "Art meets engineering",
    body: "Design and code share one language in our studio. Prototypes ship in production stacks, not Figma frames.",
  },
  {
    n: "04",
    title: "Built to scale with you",
    body: "Identity systems, design tokens, and component libraries that compound — from your first landing page to your hundredth.",
  },
];

export const Approach = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section ref={ref} id="approach" className="relative bg-background py-28 md:py-44 overflow-hidden">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-12 mb-24 reveal">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              <span className="h-px w-10 bg-primary" />
              (004) — Studio philosophy
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em] text-balance">
              A practice, not a <span className="italic font-light text-primary">production line</span>.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 self-end text-muted-foreground text-lg text-pretty">
            We work with a small number of clients each year. That deliberate cap is why our work doesn't look like everyone else's.
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-4 md:sticky md:top-32">
            <motion.div
              style={{ rotate }}
              className="relative aspect-square w-full max-w-xs"
              aria-hidden
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <path id="circ" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
                </defs>
                <text className="font-mono text-[10px] tracking-[0.4em] fill-foreground uppercase">
                  <textPath href="#circ" startOffset="0">
                    Strategy · Identity · Engineering · Motion · 
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="h-3 w-3 rounded-full bg-primary shadow-glow" />
              </div>
            </motion.div>
          </div>

          <ul className="md:col-span-8 space-y-px bg-border/50 rounded-2xl overflow-hidden border border-border">
            {principles.map((p, i) => (
              <motion.li
                key={p.n}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="bg-background p-8 md:p-10 group hover:bg-secondary/50 transition-colors duration-500"
              >
                <div className="grid grid-cols-12 gap-6 items-baseline">
                  <span className="col-span-2 md:col-span-1 font-mono text-xs text-primary">{p.n}</span>
                  <h3 className="col-span-10 md:col-span-5 font-display text-2xl md:text-3xl text-balance leading-tight">
                    {p.title}
                  </h3>
                  <p className="col-span-12 md:col-span-6 text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
