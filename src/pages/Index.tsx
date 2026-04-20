import { useEffect } from "react";
import { Nav } from "@/components/studio/Nav";
import { Hero } from "@/components/studio/Hero";
import { Marquee } from "@/components/studio/Marquee";
import { Services } from "@/components/studio/Services";
import { Work } from "@/components/studio/Work";
import { Approach } from "@/components/studio/Approach";
import { Contact } from "@/components/studio/Contact";
import { Footer } from "@/components/studio/Footer";
import { Cursor } from "@/components/studio/Cursor";
import { ScrollProgress } from "@/components/studio/ScrollProgress";
import { useReveal } from "@/hooks/useReveal";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Meridian Studio — Design & Engineering for Ambitious Brands";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta(
      "description",
      "Independent design & engineering studio building brand systems, digital flagships, and moving identities for ambitious teams worldwide."
    );
    let canon = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canon) {
      canon = document.createElement("link");
      canon.rel = "canonical";
      document.head.appendChild(canon);
    }
    canon.href = window.location.origin + "/";
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Cursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Approach />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
