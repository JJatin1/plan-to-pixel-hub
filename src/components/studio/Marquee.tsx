const items = [
  "Brand Strategy",
  "Identity Systems",
  "Web Design",
  "Engineering",
  "Design Retainers",
  "Motion",
  "E-commerce",
  "Art Direction",
  "Type Design",
  "Interaction",
];

const Row = ({ reverse = false }: { reverse?: boolean }) => {
  const row = [...items, ...items, ...items];
  return (
    <div className={`flex gap-10 whitespace-nowrap ${reverse ? "marquee-reverse" : "marquee"}`}>
      {row.map((t, i) => (
        <span key={i} className="flex items-center gap-10 font-display text-[7vw] md:text-[5vw] leading-none">
          <span className={i % 3 === 0 ? "italic font-light text-primary" : "text-ink-foreground/80"}>{t}</span>
          <span className="inline-block h-3 w-3 rounded-full bg-ink-foreground/20" />
        </span>
      ))}
    </div>
  );
};

export const Marquee = () => (
  <section className="relative bg-ink text-ink-foreground py-10 md:py-14 overflow-hidden border-y border-ink-foreground/10">
    <div className="edge-fade space-y-6">
      <Row />
      <Row reverse />
    </div>
  </section>
);
