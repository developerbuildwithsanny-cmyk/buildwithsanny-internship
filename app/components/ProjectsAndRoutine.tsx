"use client";
import { useEffect, useRef } from "react";
import {
  BookOpen,
  MessageSquare,
  ShoppingCart,
  LineChart,
  Video,
  Bot,
  Package,
  Globe,
  Code,
  Wrench,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const projects: { icon: LucideIcon; color: string; title: string }[] = [
  { icon: BookOpen, color: "text-blue-400", title: "LMS Platform" },
  { icon: MessageSquare, color: "text-green-400", title: "Real-Time Chat" },
  { icon: ShoppingCart, color: "text-yellow-400", title: "Ecommerce API" },
  { icon: LineChart, color: "text-purple-400", title: "Admin Dashboard" },
  { icon: Video, color: "text-red-400", title: "Video Platform" },
  { icon: Bot, color: "text-cyan-400", title: "AI Chatbot" },
  { icon: Package, color: "text-orange-400", title: "Inventory System" },
  { icon: Globe, color: "text-emerald-400", title: "Company Website" },
];

const routine: {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  bg: string;
  color: string;
}[] = [
  {
    num: "1",
    title: "Learning",
    desc: "Concept breakdown & Architecture",
    icon: BookOpen,
    bg: "bg-blue-500/20",
    color: "text-blue-400",
  },
  {
    num: "2",
    title: "Coding",
    desc: "Guided live implementation",
    icon: Code,
    bg: "bg-brand-neon/20",
    color: "text-brand-neon",
  },
  {
    num: "3",
    title: "Assignment",
    desc: "Independent practice task",
    icon: Wrench,
    bg: "bg-yellow-500/20",
    color: "text-yellow-400",
  },
  {
    num: "4",
    title: "Project",
    desc: "Integrating into the main build",
    icon: Rocket,
    bg: "bg-purple-500/20",
    color: "text-purple-400",
  },
];

export default function ProjectsAndRoutine() {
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
    <section ref={ref} className="py-24 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Projects */}
          <div className="reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Projects You&apos;ll Build
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((p) => (
                <Card key={p.title}>
                  <CardContent className="p-5">
                    <p.icon className={`w-8 h-8 mb-3 ${p.color}`} />
                    <h4 className="font-bold text-lg">{p.title}</h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Daily Routine */}
          <div className="reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Daily Routine
            </h2>
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-neon/5 to-transparent pointer-events-none" />
              <CardContent className="p-8 space-y-6 relative z-10 text-lg">
                {routine.map((r) => (
                  <div
                    key={r.num}
                    className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5"
                  >
                    <div
                      className={`w-10 h-10 ${r.bg} ${r.color} rounded-lg flex items-center justify-center shrink-0`}
                    >
                      <r.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold">{r.num}. {r.title}:</span>{" "}
                      {r.desc}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
