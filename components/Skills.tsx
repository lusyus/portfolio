"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const categoryMeta: Record<string, { color: string; badge: string; icon: React.ReactNode }> = {
  "Programming Languages": {
    color: "from-blue-500 to-indigo-500",
    badge: "bg-blue-500/10 border-blue-500/25 text-blue-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
  },
  "Web Development": {
    color: "from-indigo-500 to-violet-500",
    badge: "bg-indigo-500/10 border-indigo-500/25 text-indigo-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" /></svg>,
  },
  "Data & Analytics": {
    color: "from-purple-500 to-pink-500",
    badge: "bg-purple-500/10 border-purple-500/25 text-purple-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  },
  "Tools & Platforms": {
    color: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-500/10 border-emerald-500/25 text-emerald-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
  "Systems & Methodologies": {
    color: "from-amber-500 to-orange-500",
    badge: "bg-amber-500/10 border-amber-500/25 text-amber-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
  },
  "Professional Skills": {
    color: "from-rose-500 to-pink-500",
    badge: "bg-rose-500/10 border-rose-500/25 text-rose-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
  Languages: {
    color: "from-cyan-500 to-blue-500",
    badge: "bg-cyan-500/10 border-cyan-500/25 text-cyan-300",
    icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>,
  },
};

// Featured skills with percentage for animated bars
const featuredSkills = [
  { name: "Next.js / React",    pct: 88 },
  { name: "UI/UX (Figma)",      pct: 85 },
  { name: "PHP / MySQL",        pct: 78 },
  { name: "Systems Analysis",   pct: 82 },
  { name: "Data Analytics",     pct: 72 },
  { name: "Project Management", pct: 80 },
];

function SkillBar({ name, pct }: { name: string; pct: number }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTriggered(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={barRef} className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-xs font-bold text-indigo-400">{triggered ? `${pct}%` : "0%"}</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: triggered ? `${pct}%` : "0%",
            background: "linear-gradient(90deg, #6366f1, #a855f7, #f472b6)",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const categories = Object.keys(skills) as (keyof typeof skills)[];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 via-purple-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Skills</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            What I <span className="text-gradient">Know</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#06b6d4,#6366f1)" }} />
        </ScrollReveal>

        {/* Featured skill bars */}
        <ScrollReveal>
          <div className="glass-card border border-white/5 rounded-2xl p-6 sm:p-8 mb-10">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              Core Proficiencies
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {featuredSkills.map((s) => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>
        </ScrollReveal>

        {/* Skill badge groups */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category, i) => {
            const meta = categoryMeta[category] ?? {
              color: "from-indigo-500 to-purple-500",
              badge: "bg-indigo-500/10 border-indigo-500/25 text-indigo-300",
              icon: null,
            };
            return (
              <ScrollReveal key={category} delay={(i % 4) as 0|1|2|3|4}>
                <div className="glass-card border border-white/5 rounded-2xl p-5 card-hover group h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${meta.color} p-0.5`}>
                      <div className="w-full h-full rounded-[9px] bg-[#0d1320] flex items-center justify-center text-slate-300">
                        {meta.icon}
                      </div>
                    </div>
                    <h3 className="text-white font-semibold text-sm leading-tight">{category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills[category].map((skill) => (
                      <span
                        key={skill}
                        className={`px-2.5 py-1 text-xs font-medium rounded-full border transition-all duration-200 hover:scale-105 cursor-default ${meta.badge}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
