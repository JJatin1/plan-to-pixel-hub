const items = [
  "Brand Strategy",
  "Identity Systems",
  "Web Design",
  "Full-Stack Engineering",
  "Design Retainers",
  "Motion & Interaction",
  "E-commerce",
  "Art Direction",
];

export const Marquee = () => {
  const row = [...items, ...items];
  return (
    <section className="border-y border-border bg-background py-6 overflow-hidden">
      <div className="flex gap-12 marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl text-muted-foreground/70">
            {t}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
};
