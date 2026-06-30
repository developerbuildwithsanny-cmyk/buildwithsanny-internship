"use client";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ApplyAndFooter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("active");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        id="apply"
        ref={ref}
        className="py-32 relative overflow-hidden text-center"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-neon/10 blur-[120px] rounded-full pointer-events-none z-0" />

        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
          <h2 className="reveal text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
            <span className="block">Build Like an Engineer.</span>
            <span className="block">Think Like an Architect.</span>
            <span className="block neon-text">Ship Like a Startup.</span>
          </h2>

          <Button asChild variant="neon" size="xl" className="reveal">
            <a href="#">
              Apply for Internship
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          <p className="reveal mt-6 text-brand-light text-sm">
            Limited seats. Strict selection process.
          </p>
        </div>
      </section>

      <footer className="py-8 border-t border-white/5 text-center text-brand-light text-sm bg-black relative z-10">
        <p>© 2026 Engineering Bootcamp · All rights reserved.</p>
      </footer>
    </>
  );
}
