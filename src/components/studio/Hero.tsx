import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "./Magnetic";

const SplitText = ({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) => (
  <span className={className} aria-label={text}>
    {text.split(" ").map((word, wi) => (
      <span key={wi} className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] mr-[0.25em] last:mr-0 align-bottom">
        <span className="inline-block">
          {word.split("").map((ch, ci) => (
            <motion.span
              key={ci}
              className="char"
              initial={{ y: "110%", opacity: 0, rotate: 6 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{
                duration: 0.9,
                delay: delay + (wi * 0.05) + (ci * 0.025),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      </span>
    ))}
  </span>
);

const useClock = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Europe/Stockholm",
        })
      );
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);
  return time;
};

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const time = useClock();

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ink text-ink-foreground grain"
    >
      {/* Aurora blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob bg-primary/50 h-[640px] w-[640px] -top-48 -left-40" />
        <div className="blob bg-primary-glow/40 h-[520px] w-[520px] top-1/4 -right-24" style={{ animationDelay: "-5s" }} />
        <div className="blob bg-primary/25 h-[420px] w-[420px] bottom-[-80px] left-1/3" style={{ animationDelay: "-9s" }} />
        <div className="blob bg-primary-glow/20 h-[300px] w-[300px] top-1/2 left-1/2 -translate-x-1/2" style={{ animationDelay: "-12s" }} />
      </div>

      {/* Animated conic shimmer */}
      <div className="absolute inset-0 opacity-30 mix-blend-screen pointer-events-none aurora-spin"
        style={{
          backgroundImage:
            "conic-gradient(from 0deg at 50% 50%, transparent 0deg, hsl(var(--primary) / 0.25) 60deg, transparent 120deg, hsl(var(--primary-glow) / 0.2) 220deg, transparent 320deg)",
          filter: "blur(60px)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--ink-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--ink-foreground)) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Scanning beam */}
      <div className="absolute inset-x-0 top-0 h-[140%] pointer-events-none scan-beam opacity-[0.07]" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/20 to-ink" />

      {/* Top status bar */}
      <motion.div
        className="absolute top-20 left-0 right-0 z-10 px-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <div className="container flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Available — Q3 2026
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span>59.33°N / 18.07°E</span>
            <span className="text-ink-foreground/80">{time} CET</span>
          </div>
        </div>
      </motion.div>

      {/* Main hero content */}
      <motion.div
        style={{ y, opacity }}
        className="container relative z-10 flex min-h-[100svh] flex-col justify-center pt-32 pb-24"
      >
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-ink-foreground/60 mb-10 font-mono"
        >
          <span className="h-px w-12 bg-primary" />
          <span>(Index — 001)</span>
          <span className="text-ink-foreground/40">/ Independent design practice</span>
        </motion.div>

        <h1 className="font-display text-balance leading-[0.88] tracking-[-0.03em] text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[9.5vw]">
          <span className="block">
            <SplitText text="We design" />
          </span>
          <span className="block">
            <SplitText
              text="things that"
              delay={0.25}
              className="italic font-light"
            />
          </span>
          <span className="block">
            <SplitText text="people feel." delay={0.5} />
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block ml-4 align-middle h-[0.7em] w-[0.7em] rounded-full bg-gradient-flame shadow-glow"
            />
          </span>
        </h1>

        <div className="mt-16 grid md:grid-cols-12 gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.9 }}
            className="md:col-span-5 text-base md:text-lg text-ink-foreground/70 leading-relaxed text-pretty"
          >
            An independent studio building <span className="text-ink-foreground">brand systems</span>, digital flagships, and <span className="text-ink-foreground">moving identities</span> for ambitious teams — from solo founders to global enterprises.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="md:col-span-4 md:col-start-9 flex md:justify-end"
          >
            <Magnetic strength={0.4}>
              <a
                href="#services"
                data-cursor="Explore"
                className="group relative inline-flex h-36 w-36 items-center justify-center rounded-full bg-primary text-primary-foreground overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-flame opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-center leading-tight">
                  Begin<br />a project
                  <span className="block mt-2 text-lg">↓</span>
                </span>
                <span className="absolute inset-0 rounded-full border border-primary-foreground/20 scale-100 group-hover:scale-110 transition-transform duration-700" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Bottom ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-8 left-0 right-0 px-6"
        >
          <div className="container flex items-end justify-between gap-8 border-t border-ink-foreground/15 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">
            <div className="flex items-center gap-2">
              <span className="inline-block h-1 w-1 rounded-full bg-primary animate-blink" />
              Scroll to explore
            </div>
            <div className="hidden md:flex items-center gap-10">
              <span>14 yrs · 220 projects · 38 countries</span>
            </div>
            <div>©2012 — 2026</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
