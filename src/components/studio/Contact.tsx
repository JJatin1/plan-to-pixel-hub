import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Magnetic } from "./Magnetic";

export const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast({
        title: "Inquiry received",
        description: "A senior strategist will be in touch within one business day.",
      });
    }, 700);
  };

  return (
    <section id="contact" className="relative bg-ink text-ink-foreground grain overflow-hidden py-28 md:py-44">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob bg-primary/30 h-[500px] w-[500px] -bottom-32 -right-20" />
        <div className="blob bg-primary-glow/20 h-[360px] w-[360px] top-10 -left-20" style={{ animationDelay: "-7s" }} />
      </div>

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="max-w-5xl mb-20"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-foreground/50 mb-6">
            <span className="h-px w-10 bg-primary" />
            (005) — Begin a project
          </div>
          <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.88] tracking-[-0.03em] text-balance">
            Let's make <span className="italic font-light text-primary">something</span> people remember.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4 space-y-10">
            <p className="text-ink-foreground/70 text-lg max-w-md">
              Share a few details and we'll match you with the right team and tier. We respond to every qualified inquiry within one business day.
            </p>
            <div className="space-y-6 text-sm">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-foreground/40 mb-2">Studio</div>
                <a href="mailto:hello@meridian.studio" className="text-ink-foreground hover:text-primary transition-colors">hello@meridian.studio</a>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-foreground/40 mb-2">Press</div>
                <a href="mailto:press@meridian.studio" className="text-ink-foreground hover:text-primary transition-colors">press@meridian.studio</a>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-foreground/40 mb-2">Studio</div>
                Stockholm · 59.33°N / 18.07°E
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="md:col-span-8 space-y-2">
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-2">
              <Field label="Full name" name="name" required />
              <Field label="Corporate email" name="email" type="email" required />
            </div>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-2">
              <Select label="Company size" name="size" options={["Individual", "Startup (1–20)", "SMB (21–200)", "Enterprise (200+)"]} />
              <Select label="Budget range" name="budget" options={["< $10k", "$10k – $50k", "$50k – $150k", "$150k+"]} />
            </div>
            <div className="float-field pt-4">
              <textarea
                name="description"
                rows={4}
                required
                placeholder=" "
                id="desc"
              />
              <label htmlFor="desc">What are you building?</label>
            </div>

            <div className="pt-10">
              <Magnetic strength={0.3}>
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor="Send"
                  className="group relative inline-flex h-44 w-44 items-center justify-center rounded-full bg-primary text-primary-foreground overflow-hidden disabled:opacity-60"
                >
                  <span className="absolute inset-0 bg-gradient-flame opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-center leading-tight">
                    {submitting ? "Sending…" : <>Send<br />inquiry<span className="block mt-2 text-xl">→</span></>}
                  </span>
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) => (
  <div className="float-field pt-4">
    <input id={name} name={name} type={type} required={required} placeholder=" " />
    <label htmlFor={name}>{label}</label>
  </div>
);

const Select = ({ label, name, options }: { label: string; name: string; options: string[] }) => (
  <div className="float-field pt-4">
    <select id={name} name={name} required defaultValue="">
      <option value="" disabled></option>
      {options.map((o) => <option key={o} value={o} className="bg-ink text-ink-foreground">{o}</option>)}
    </select>
    <label htmlFor={name}>{label}</label>
  </div>
);
