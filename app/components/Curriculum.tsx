"use client";
import { useEffect, useRef } from "react";
import {
  FileCode,
  Atom,
  Wind,
  Layers,
  Flame,
  GitBranch,
  Triangle,
  Code,
  Leaf,
  Database,
  Box,
  Cloud,
  Zap,
  Key,
  Settings,
  Rabbit,
  Archive,
  Server,
  Check,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type Tool = { icon: LucideIcon; label: string; color?: string };

const frontendTools: Tool[] = [
  { icon: FileCode, label: "Next.js" },
  { icon: Atom, label: "React", color: "#61DAFB" },
  { icon: Wind, label: "Tailwind", color: "#38BDF8" },
  { icon: Layers, label: "Redux", color: "#764ABC" },
  { icon: Flame, label: "Firebase", color: "#FFCA28" },
  { icon: GitBranch, label: "Git", color: "#F05032" },
  { icon: Triangle, label: "Vercel" },
];

const backendTools: Tool[] = [
  { icon: Code, label: "Python", color: "#3776AB" },
  { icon: Leaf, label: "Django", color: "#44B78B" },
  { icon: Database, label: "PostgreSQL", color: "#336791" },
  { icon: Box, label: "Docker", color: "#2496ED" },
  { icon: Cloud, label: "AWS", color: "#FF9900" },
  { icon: Zap, label: "Redis", color: "#DC382D" },
  { icon: Key, label: "JWT" },
  { icon: Settings, label: "Celery", color: "#37814A" },
  { icon: Rabbit, label: "RabbitMQ", color: "#FF6600" },
  { icon: Archive, label: "S3", color: "#569A31" },
  { icon: Server, label: "EC2", color: "#FF9900" },
];

const frontendOutcomes = [
  "Build Production UI",
  "Authentication Flows",
  "Firestore & DB Design",
  "File Storage Handling",
  "Continuous Deployment",
  "Clean Folder Structure",
  "Reusable Components & HOC",
  "Advanced Git Workflow",
];

const backendOutcomes = [
  "Scalable REST APIs",
  "JWT Authentication",
  "Complex CRUD & ORM",
  "S3 Image Uploads",
  "Docker Containerization",
  "Redis Caching Strategy",
  "Async Tasks with Celery",
  "AWS EC2 Deployment",
];

function ToolGrid({ tools }: { tools: Tool[] }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {tools.map((t) => (
        <div key={t.label} className="flex flex-col items-center gap-1.5">
          <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <t.icon
              className="w-6 h-6"
              style={{ color: t.color || "#A3A3A3" }}
            />
          </div>
          <span className="text-[11px] text-brand-light font-medium text-center leading-tight">
            {t.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function OutcomeList({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <ul className="space-y-4 text-lg w-full">
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-center gap-4 ${reverse ? "md:flex-row-reverse" : ""}`}
        >
          <Check className="w-5 h-5 text-brand-neon shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Curriculum() {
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
    <section id="curriculum" ref={ref} className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10 timeline-line">
        <div className="text-center mb-20 reveal">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            The Curriculum
          </h2>
          <p className="text-brand-light">30 days of relentless execution.</p>
        </div>

        {/* Phase 1: Frontend */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full mb-32 relative">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 h-6 bg-brand-black border-4 border-brand-neon rounded-full z-20 shadow-[0_0_15px_rgba(124,255,0,0.6)]" />

          <div className="reveal w-full md:w-[45%] pl-16 md:pl-0 md:pr-12 flex justify-end">
            <Card className="w-full">
              <CardContent className="p-8">
                <div className="inline-block px-3 py-1 bg-white/10 text-xs font-bold rounded-md mb-6 uppercase tracking-wider text-brand-neon">
                  Phase 1 • 15 Days
                </div>
                <h3 className="text-3xl font-bold mb-6">Frontend Engineering</h3>
                <ToolGrid tools={frontendTools} />
              </CardContent>
            </Card>
          </div>

          <div className="reveal w-full md:w-[45%] pl-16 md:pl-12 mt-8 md:mt-0">
            <h4 className="text-sm font-semibold mb-6 text-white/80 uppercase tracking-widest">
              Learning Outcomes
            </h4>
            <OutcomeList items={frontendOutcomes} />
          </div>
        </div>

        {/* Phase 2: Backend */}
        <div className="flex flex-col md:flex-row-reverse items-center justify-between w-full relative">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 h-6 bg-brand-black border-4 border-brand-neon rounded-full z-20 shadow-[0_0_15px_rgba(124,255,0,0.6)]" />

          <div className="reveal w-full md:w-[45%] pl-16 md:pl-12 flex justify-start">
            <Card className="w-full">
              <CardContent className="p-8">
                <div className="inline-block px-3 py-1 bg-white/10 text-xs font-bold rounded-md mb-6 uppercase tracking-wider text-brand-neon">
                  Phase 2 • 15 Days
                </div>
                <h3 className="text-3xl font-bold mb-6">Backend Engineering</h3>
                <ToolGrid tools={backendTools} />
              </CardContent>
            </Card>
          </div>

          <div className="reveal w-full md:w-[45%] pl-16 md:pl-0 md:pr-12 mt-8 md:mt-0 flex flex-col md:items-end md:text-right">
            <h4 className="text-sm font-semibold mb-6 text-white/80 uppercase tracking-widest">
              Learning Outcomes
            </h4>
            <OutcomeList items={backendOutcomes} reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
