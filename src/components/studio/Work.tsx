import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import w1 from "@/assets/work-1.jpg";
import w2 from "@/assets/work-2.jpg";
import w3 from "@/assets/work-3.jpg";
import w4 from "@/assets/work-4.jpg";

type Project = {
  id: string;
  index: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  challenge: string;
  strategy: string;
  execution: string;
  result: string;
};

const projects: Project[] = [
  {
    id: "p1",
    index: "01",
    title: "Atelier Norden",
    client: "Boutique Hospitality",
    category: "Brand Identity",
    year: "2025",
    image: w1,
    challenge: "A 12-property hospitality group felt visually fragmented across markets.",
    strategy: "Unified identity system anchored in regional craft, with modular sub-brands.",
    execution: "Custom wordmark, paper-led collateral, and a flexible photographic language.",
    result: "+34% direct bookings within 6 months of launch.",
  },
  {
    id: "p2",
    index: "02",
    title: "Helio OS",
    client: "B2B SaaS",
    category: "Product Design",
    year: "2025",
    image: w2,
    challenge: "Onboarding drop-off was crippling activation for an analytics platform.",
    strategy: "Re-architected the IA and introduced progressive disclosure throughout.",
    execution: "Dark-first product UI, motion-led empty states, design tokens at scale.",
    result: "Activation +62%, time-to-first-value cut from 14 to 3 minutes.",
  },
  {
    id: "p3",
    index: "03",
    title: "Maison Steel",
    client: "Fashion E-commerce",
    category: "Web Development",
    year: "2024",
    image: w3,
    challenge: "Editorial brand was selling like a generic Shopify template.",
    strategy: "Story-first commerce: long-form lookbooks fused with frictionless checkout.",
    execution: "Custom headless storefront, art-directed PDPs, sub-1.2s LCP globally.",
    result: "Conversion rate +48%, average order value +29%.",
  },
  {
    id: "p4",
    index: "04",
    title: "Pavilion Press",
    client: "Cultural Institution",
    category: "Print & Digital",
    year: "2024",
    image: w4,
    challenge: "A historic publisher needed to reach a younger, design-literate audience.",
    strategy: "Treat each title as a visual artifact; build a system that lets posters lead.",
    execution: "Modular grid, archival typography, recyclable poster series.",
    result: "300% growth in subscriber base across two seasons.",
  },
];

export const Work = () => {
  const [open, setOpen] = useState<Project | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const headlineY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={ref} id="work" className="relative bg-ink text-ink-foreground py-28 md:py-44 overflow-hidden">
      <div className="container">
        <motion.div style={{ y: headlineY }} className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-foreground/50 mb-6">
              <span className="h-px w-10 bg-primary" />
              (003) — Selected work
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em] text-balance">
              Thinking, made <span className="italic font-light text-primary">visible</span>.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 self-end text-ink-foreground/60 text-lg text-pretty">
            Each case is structured the way we work — challenge, strategy, execution, result. Hover to feel it. Click to read it.
          </div>
        </motion.div>

        {/* Editorial list with image preview */}
        <div className="relative" onMouseLeave={() => setHover(null)}>
          {/* Floating image preview */}
          <AnimatePresence mode="wait">
            {hover && (
              <motion.div
                key={hover}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block pointer-events-none absolute right-0 top-0 z-10 w-[42%] aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated"
              >
                <img
                  src={projects.find((p) => p.id === hover)?.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </motion.div>
            )}
          </AnimatePresence>

          <ul className="border-t border-ink-foreground/15 lg:max-w-[58%]">
            {projects.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="border-b border-ink-foreground/15"
              >
                <button
                  onMouseEnter={() => setHover(p.id)}
                  onClick={() => setOpen(p)}
                  data-cursor="View"
                  className="group w-full text-left py-8 md:py-10 grid grid-cols-12 items-center gap-4"
                >
                  <span className="col-span-2 md:col-span-1 font-mono text-xs text-ink-foreground/40">
                    {p.index}
                  </span>
                  <span className="col-span-10 md:col-span-7 font-display text-3xl md:text-5xl leading-tight transition-all duration-500 group-hover:translate-x-3 group-hover:text-primary">
                    {p.title}
                  </span>
                  <span className="hidden md:block col-span-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">
                    {p.category}
                  </span>
                  <span className="hidden md:block col-span-1 text-right font-mono text-xs text-ink-foreground/40">
                    {p.year}
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {open && <CaseStudyModal project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
};

const CaseStudyModal = ({ project, onClose }: { project: Project; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[80] flex items-end md:items-center justify-center bg-ink/80 backdrop-blur-md p-0 md:p-6"
    onClick={onClose}
  >
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 60, opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-background rounded-t-3xl md:rounded-3xl shadow-elevated"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        data-cursor="Close"
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-background/95 border border-border hover:bg-foreground hover:text-background transition-colors"
        aria-label="Close case study"
      >
        ✕
      </button>
      <img src={project.image} alt={project.title} className="w-full aspect-[16/9] object-cover" />
      <div className="p-8 md:p-14">
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
          {project.category} — {project.client} · {project.year}
        </div>
        <h3 className="font-display text-4xl md:text-6xl mb-12 tracking-[-0.02em]">{project.title}</h3>
        <dl className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {[
            ["01 — The Challenge", project.challenge],
            ["02 — The Strategy", project.strategy],
            ["03 — The Execution", project.execution],
            ["04 — The Result", project.result],
          ].map(([label, body]) => (
            <div key={label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-3">{label}</dt>
              <dd className="text-foreground/80 leading-relaxed">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  </motion.div>
);
