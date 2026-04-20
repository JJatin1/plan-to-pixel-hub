import { useEffect } from "react";
import { Nav } from "@/components/studio/Nav";
import { Hero } from "@/components/studio/Hero";
import { Marquee } from "@/components/studio/Marquee";
import { Services } from "@/components/studio/Services";
import { Work } from "@/components/studio/Work";
import { Approach } from "@/components/studio/Approach";
import { Contact } from "@/components/studio/Contact";
import { Footer } from "@/components/studio/Footer";
import { useReveal } from "@/hooks/useReveal";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Meridian Studio — Scalable Design & Web Architecture";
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
      "Premium design & web development studio for global brands. Scalable identity systems, digital flagships, and engineering — from founders to enterprise."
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
