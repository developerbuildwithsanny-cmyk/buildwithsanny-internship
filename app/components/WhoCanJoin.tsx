"use client";
import { useEffect, useRef } from "react";
import {
  Users,
  Check,
  X,
  Clock,
  Hammer,
  GraduationCap,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Clock,
    title: "Daily 3–4 Hours Practice",
    desc: "Intensity is the shortcut. Commit the time, build muscle memory, and code every single day.",
  },
  {
    icon: Hammer,
    title: "Build Real Products",
    desc: "No to-do apps. Build complete, production-ready systems that solve actual business problems.",
  },
  {
    icon: GraduationCap,
    title: "1:1 Mentorship",
    desc: "Get unblocked instantly. Direct access to senior engineers to review your code and architecture.",
  },
  {
    icon: Rocket,
    title: "Industry Workflow",
    desc: "Learn Git, PR reviews, CI/CD, and agile execution. Work exactly like a team in a top tech company.",
  },
];

export default function WhoCanJoin() {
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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 relative border-t border-white/5 bg-gradient-to-b from-brand-black to-[#111]"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Eligibility */}
          <Card className="reveal lg:col-span-1">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Users className="w-7 h-7 text-brand-neon" />
                Who Can Join?
              </h3>
              <ul className="space-y-4">
                {["HTML", "CSS", "JavaScript Basics", "Passion to Build"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3 text-white">
                      <Check className="w-5 h-5 text-brand-neon shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="flex items-center gap-3 text-red-400 font-medium">
                  <X className="w-5 h-5 shrink-0" />
                  Not for absolute beginners
                </p>
              </div>
            </CardContent>
          </Card>

          {/* What Makes This Different */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <Card
                key={f.title}
                className="reveal"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <CardContent className="p-6 flex flex-col gap-4">
                  <f.icon className="w-9 h-9 text-brand-neon" />
                  <div>
                    <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                    <p className="text-brand-light text-sm">{f.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
