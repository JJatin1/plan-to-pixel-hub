const items = [
  "Brand Strategy",
  "Identity Systems",
  "Web Design",
  "Engineering",
  "Design Retainers",
  "Motion Direction",
  "E-commerce",
  "Art Direction",
  "Type Design",
  "Interaction",
  "Editorial",
  "Packaging",
  "Naming",
  "Campaigns",
  "3D & CGI",
  "Sound Design",
  "Spatial",
  "Print",
];

export const Marquee = () => {
  const row = [...items, ...items, ...items];
  return (
    <section className="relative bg-background text-foreground py-8 md:py-10 overflow-hidden border-y border-border">
      <div className="edge-fade">
        <div className="flex gap-10 whitespace-nowrap marquee">
          {row.map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-display text-[6vw] md:text-[3.4vw] leading-none"
            >
              <span className={i % 4 === 0 ? "italic font-light text-primary" : "text-foreground/85"}>
                {t}
              </span>
              <span className="inline-block h-2 w-2 rounded-full bg-foreground/25" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
