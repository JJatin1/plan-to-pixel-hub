import { useEffect, useRef, useState } from "react";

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
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [boost, setBoost] = useState(1);

  useEffect(() => {
    let x = 0;
    let raf = 0;
    let last = performance.now();
    const baseSpeed = 60; // px per second

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const track = trackRef.current;
      if (track) {
        const width = track.scrollWidth / 3; // one set
        x -= baseSpeed * boost * dt;
        if (-x >= width) x += width;
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [boost]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const rel = (e.clientX - rect.left) / rect.width; // 0..1
    // distance from center, 0 at middle, 1 at edges
    const edge = Math.min(1, Math.abs(rel - 0.5) * 2);
    // ease: stays near 1 in middle, ramps up sharply near edges, max ~6x
    const next = 1 + Math.pow(edge, 2.2) * 5;
    setBoost(next);
  };

  const onLeave = () => setBoost(1);

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative bg-background text-foreground py-10 md:py-14 overflow-hidden border-y border-border"
    >
      <div className="edge-fade">
        <div
          ref={trackRef}
          className="flex gap-10 whitespace-nowrap will-change-transform"
        >
          {row.map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-display text-[6vw] md:text-[3.4vw] leading-[1.2] pb-[0.15em]"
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
