import { useState } from "react";
import { cn } from "@/lib/utils";
import w1 from "@/assets/work-1.jpg";
import w2 from "@/assets/work-2.jpg";
import w3 from "@/assets/work-3.jpg";
import w4 from "@/assets/work-4.jpg";

type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  span: string;
  challenge: string;
  strategy: string;
  execution: string;
  result: string;
};

const projects: Project[] = [
  {
    id: "p1",
    title: "Atelier Norden",
    client: "Boutique Hospitality",
    category: "Brand Identity",
    image: w1,
    span: "md:col-span-7 md:row-span-2",
    challenge: "A 12-property hospitality group felt visually fragmented across markets.",
    strategy: "Unified identity system anchored in regional craft, with modular sub-brands.",
    execution: "Custom wordmark, paper-led collateral, and a flexible photographic language.",
    result: "+34% direct bookings within 6 months of launch.",
  },
  {
    id: "p2",
    title: "Helio OS",
    client: "B2B SaaS",
    category: "Product Design",
    image: w2,
    span: "md:col-span-5",
    challenge: "Onboarding drop-off was crippling activation for an analytics platform.",
    strategy: "Re-architected the IA and introduced progressive disclosure throughout.",
    execution: "Dark-first product UI, motion-led empty states, design tokens at scale.",
    result: "Activation +62%, time-to-first-value cut from 14 to 3 minutes.",
  },
  {
    id: "p3",
    title: "Maison Steel",
    client: "Fashion E-commerce",
    category: "Web Development",
    image: w3,
    span: "md:col-span-5",
    challenge: "Editorial brand was selling like a generic Shopify template.",
    strategy: "Story-first commerce: long-form lookbooks fused with frictionless checkout.",
    execution: "Custom headless storefront, art-directed PDPs, sub-1.2s LCP globally.",
    result: "Conversion rate +48%, average order value +29%.",
  },
  {
    id: "p4",
    title: "Pavilion Press",
    client: "Cultural Institution",
    category: "Print & Digital",
    image: w4,
    span: "md:col-span-7",
    challenge: "A historic publisher needed to reach a younger, design-literate audience.",
    strategy: "Treat each title as a visual artifact; build a system that lets posters lead.",
    execution: "Modular grid, archival typography, recyclable poster series.",
    result: "300% growth in subscriber base across two seasons.",
  },
];

export const Work = () => {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="bg-secondary/40 py-28 md:py-40">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-12 mb-16 reveal">
          <div className="md:col-span-6">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              ◆ Selected work
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-[1] tracking-tight text-balance">
              We sell <em className="text-primary not-italic">thinking</em>, not pixels.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end text-muted-foreground text-lg">
            Every case study is structured the way we work: challenge, strategy, execution,
            result. Click any project to read the full narrative.
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 auto-rows-[280px] md:auto-rows-[300px]">
          {projects.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpen(p)}
              className={cn(
                "reveal group relative overflow-hidden rounded-2xl bg-ink text-left",
                p.span
              )}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-ink-foreground">
                <div className="text-xs uppercase tracking-[0.2em] text-ink-foreground/70 mb-2">
                  {p.category} — {p.client}
                </div>
                <div className="font-display text-2xl md:text-3xl flex items-end justify-between gap-4">
                  {p.title}
                  <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-base">
                    Read case →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && <CaseStudyModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

const CaseStudyModal = ({ project, onClose }: { project: Project; onClose: () => void }) => (
  <div
    className="fixed inset-0 z-[60] flex items-end md:items-center justify-center bg-ink/70 backdrop-blur-sm animate-fade-up p-0 md:p-6"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-background rounded-t-2xl md:rounded-2xl shadow-elevated"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-background/90 border border-border hover:bg-foreground hover:text-background transition-colors duration-300"
        aria-label="Close case study"
      >
        ✕
      </button>
      <img src={project.image} alt={project.title} className="w-full aspect-[16/9] object-cover" />
      <div className="p-8 md:p-12">
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
          {project.category} — {project.client}
        </div>
        <h3 className="font-display text-4xl md:text-5xl mb-10">{project.title}</h3>
        <dl className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {[
            ["01 — The Challenge", project.challenge],
            ["02 — The Strategy", project.strategy],
            ["03 — The Execution", project.execution],
            ["04 — The Result", project.result],
          ].map(([label, body]) => (
            <div key={label}>
              <dt className="text-xs uppercase tracking-[0.2em] text-primary mb-2">{label}</dt>
              <dd className="text-foreground/80 leading-relaxed">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </div>
);
