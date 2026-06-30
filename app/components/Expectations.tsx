"use client";
import { useEffect, useRef } from "react";
import { Check, X, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Expectations() {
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
    <section ref={ref} className="py-24 relative bg-[#0B0B0B] border-t border-white/10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Expectations */}
          <Card className="reveal">
            <CardHeader className="border-b border-white/10 pb-4">
              <CardTitle>Expectations</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ul className="space-y-4">
                {[
                  "Spend 3–4 hours daily",
                  "Complete assignments",
                  "Push code to GitHub",
                  "Deploy every project",
                  "Ask questions & debug",
                  "Practice consistently",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-brand-neon shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Not Included */}
          <Card className="reveal">
            <CardHeader className="border-b border-white/10 pb-4">
              <CardTitle>Not Included</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ul className="space-y-4 text-brand-light">
                {[
                  "Recorded Course Dump",
                  "Spoon Feeding Concepts",
                  "Watching Videos Only",
                  "Copy-Paste Coding",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm italic text-white/50">
                This is an active building environment, not passive entertainment.
              </p>
            </CardContent>
          </Card>

          {/* What You'll Get */}
          <Card className="reveal">
            <CardHeader className="border-b border-white/10 pb-4">
              <CardTitle>What You&apos;ll Get</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ul className="space-y-4 font-medium">
                {[
                  "Live Mentorship",
                  "Premium Notes & Docs",
                  "Full Source Code",
                  "Portfolio Projects",
                  "GitHub Code Reviews",
                  "Interview Guidance",
                  "Deployment Support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-yellow-400 shrink-0 fill-yellow-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
