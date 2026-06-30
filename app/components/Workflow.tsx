"use client";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const steps = [
  "Learn",
  "Practice",
  "Projects",
  "Code Review",
  "Debug",
  "Deploy",
  "Interview",
  "Job Ready",
];

export default function Workflow() {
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
    <section
      ref={ref}
      className="py-24 relative overflow-hidden bg-gradient-to-b from-black to-[#0a1105]"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Internship Workflow
          </h2>
          <p className="text-brand-light">
            The continuous loop to engineering excellence.
          </p>
        </div>

        <div className="reveal flex flex-wrap justify-center items-center gap-4 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            return (
              <div key={step} className="flex items-center gap-4">
                {isLast ? (
                  <span className="px-6 py-3 rounded-lg flex items-center justify-center text-sm md:text-base whitespace-nowrap bg-brand-neon text-black font-bold">
                    {step}
                  </span>
                ) : (
                  <Badge className="px-6 py-3 text-sm md:text-base whitespace-nowrap rounded-lg font-normal">
                    {step}
                  </Badge>
                )}
                {!isLast && (
                  <ArrowRight className="w-5 h-5 text-brand-light opacity-50" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
