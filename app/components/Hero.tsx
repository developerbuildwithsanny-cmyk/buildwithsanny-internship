"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => el.classList.add("active"));
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20 pointer-events-none z-0" />
      <div className="neon-bg-glow top-1/4 left-1/2 -translate-x-1/2 scale-150 absolute" />

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <Badge variant="neon" className="reveal mb-8 gap-2 px-4 py-2">
          <Rocket className="w-4 h-4 text-brand-neon" />
          <span className="uppercase tracking-wide">30 Days Intensive Program</span>
          <div className="h-4 w-px bg-white/20 mx-1" />
          <span className="text-brand-light normal-case font-normal">
            15D Frontend <span className="mx-1">•</span> 15D Backend
          </span>
        </Badge>

        <h1 className="reveal text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6">
          Full Stack + AI <br />
          <span className="text-brand-neon">Engineering Bootcamp</span>
        </h1>

        <p className="reveal text-xl md:text-2xl text-brand-light max-w-3xl mb-4 font-light">
          Become a production-ready software engineer by building real-world
          applications.
        </p>
        <p className="reveal text-lg text-white font-medium tracking-wide uppercase mb-12">
          No spoon-feeding. ONLY <span className="text-brand-neon">EXECUTION.</span>
        </p>

        <div className="reveal">
          <Button asChild variant="neon" size="xl">
            <a href="#apply">
              Apply Now
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
