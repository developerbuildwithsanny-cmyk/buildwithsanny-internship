"use client";
import { useEffect, useRef } from "react";
import {
  MessageCircle,
  Sparkles,
  Star,
  Code2,
  MousePointer2,
  Zap,
  Workflow,
  Settings,
  TerminalSquare,
  Heart,
  MoreHorizontal,
  type LucideIcon,
} from "lucide-react";

const aiTools: { icon: LucideIcon; label: string; color: string }[] = [
  { icon: MessageCircle, label: "ChatGPT", color: "#74AA9C" },
  { icon: Sparkles, label: "Claude", color: "#D97757" },
  { icon: Star, label: "Gemini", color: "#4285F4" },
  { icon: Code2, label: "Copilot", color: "#FFFFFF" },
  { icon: MousePointer2, label: "Cursor", color: "#FFFFFF" },
  { icon: Zap, label: "Zapier", color: "#FF4A00" },
  { icon: Workflow, label: "n8n", color: "#FF6D5A" },
  { icon: Settings, label: "Make", color: "#A78BFA" },
  { icon: TerminalSquare, label: "Claude Code", color: "#D97757" },
  { icon: Heart, label: "Lovable", color: "#EC4899" },
  { icon: Zap, label: "Bolt", color: "#FACC15" },
  { icon: MoreHorizontal, label: "+ More", color: "#A3A3A3" },
];

export default function AITools() {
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
    <section ref={ref} className="py-24 border-y border-white/5 bg-black">
      <div className="container mx-auto px-6 text-center">
        <h2 className="reveal text-3xl md:text-5xl font-bold mb-4">
          Powered by AI Engineering Tools
        </h2>
        <p className="reveal text-brand-light mb-16 text-lg">
          Don&apos;t just write code. Generate, debug, and scale with the best
          AI tools in the industry.
        </p>

        <div className="reveal grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 max-w-5xl mx-auto">
          {aiTools.map((tool) => (
            <div key={tool.label} className="flex flex-col items-center gap-3">
              <div className="tool-icon-wrap">
                <tool.icon className="w-9 h-9" style={{ color: tool.color }} />
              </div>
              <span className="text-xs font-semibold text-brand-light">
                {tool.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
