import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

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
    <section id="contact" className="bg-ink text-ink-foreground grain relative overflow-hidden py-28 md:py-40">
      <div className="container grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5 reveal">
          <div className="text-xs uppercase tracking-[0.2em] text-ink-foreground/60 mb-4">
            ◆ Begin a project
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1] tracking-tight text-balance mb-8">
            Tell us what you're <em className="text-primary-glow not-italic">building</em>.
          </h2>
          <p className="text-ink-foreground/70 text-lg max-w-md mb-12">
            Share a few details and we'll match you with the right team and tier. We respond
            to every qualified inquiry within one business day.
          </p>
          <div className="space-y-4 text-sm text-ink-foreground/70">
            <div>
              <div className="text-ink-foreground/50 text-xs uppercase tracking-[0.2em] mb-1">Studio</div>
              hello@meridian.studio
            </div>
            <div>
              <div className="text-ink-foreground/50 text-xs uppercase tracking-[0.2em] mb-1">Press</div>
              press@meridian.studio
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="md:col-span-7 reveal space-y-6 bg-ink-foreground/[0.03] border border-ink-foreground/10 rounded-2xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Full name" name="name" required />
            <Field label="Corporate email" name="email" type="email" required />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Select label="Company size" name="size" options={["Individual", "Startup (1–20)", "SMB (21–200)", "Enterprise (200+)"]} />
            <Select label="Budget range" name="budget" options={["< $10k", "$10k – $50k", "$50k – $150k", "$150k+"]} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-ink-foreground/60 mb-2">
              Project description
            </label>
            <textarea
              name="description"
              rows={5}
              required
              placeholder="What are you building, and what does success look like?"
              className="w-full rounded-md bg-ink-foreground/5 border border-ink-foreground/15 px-4 py-3 text-ink-foreground placeholder:text-ink-foreground/30 focus:outline-none focus:border-primary-glow transition-colors duration-300"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium shadow-glow hover:bg-primary-glow transition-all duration-500 disabled:opacity-60"
          >
            {submitting ? "Sending…" : "Send inquiry"}
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </button>
        </form>
      </div>
    </section>
  );
};

const Field = ({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) => (
  <div>
    <label className="block text-xs uppercase tracking-[0.2em] text-ink-foreground/60 mb-2">{label}</label>
    <input
      name={name}
      type={type}
      required={required}
      className="w-full rounded-md bg-ink-foreground/5 border border-ink-foreground/15 px-4 py-3 text-ink-foreground placeholder:text-ink-foreground/30 focus:outline-none focus:border-primary-glow transition-colors duration-300"
    />
  </div>
);

const Select = ({ label, name, options }: { label: string; name: string; options: string[] }) => (
  <div>
    <label className="block text-xs uppercase tracking-[0.2em] text-ink-foreground/60 mb-2">{label}</label>
    <select
      name={name}
      required
      defaultValue=""
      className="w-full rounded-md bg-ink-foreground/5 border border-ink-foreground/15 px-4 py-3 text-ink-foreground focus:outline-none focus:border-primary-glow transition-colors duration-300"
    >
      <option value="" disabled>Select…</option>
      {options.map((o) => <option key={o} value={o} className="bg-ink">{o}</option>)}
    </select>
  </div>
);
