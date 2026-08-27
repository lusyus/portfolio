"use client";

import { useRef, MouseEvent } from "react";
import { projects } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const gradients = [
  "from-indigo-500 via-violet-500 to-purple-600",
  "from-purple-500 via-pink-500 to-rose-500",
  "from-cyan-500 via-blue-500 to-indigo-500",
  "from-amber-500 via-orange-500 to-rose-500",
];

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 40px rgba(99,102,241,0.18)`;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
    card.style.boxShadow = "";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-shadow duration-200 ${className}`}
      style={{ transition: "transform 0.15s ease, box-shadow 0.15s ease" }}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <p className="text-pink-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Projects</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            Things I&apos;ve <span className="text-gradient">Built</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#a855f7,#f472b6)" }} />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={(index % 4) as 0|1|2|3|4}>
              <TiltCard className="h-full">
                <div className="group glass-card border border-white/5 rounded-2xl overflow-hidden flex flex-col h-full">
                  {/* Gradient header bar */}
                  <div className={`h-1.5 bg-gradient-to-r ${gradients[index % gradients.length]}`} />

                  {/* Shimmer overlay on hover */}
                  <div className="relative flex flex-col flex-1 p-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl pointer-events-none" />

                    {/* Header row */}
                    <div className="relative flex items-start justify-between gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[index % gradients.length]} p-0.5 flex-shrink-0`}>
                        <div className="w-full h-full rounded-[9px] bg-[#0d1320] flex items-center justify-center">
                          <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                        </div>
                      </div>

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white glass px-3 py-1.5 rounded-full border border-white/10 hover:border-indigo-500/40 transition-all duration-200 group/link"
                        >
                          <svg className="w-3.5 h-3.5 group-hover/link:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="relative text-white font-bold text-lg mb-2 leading-snug group-hover:text-gradient transition-all">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="relative text-slate-400 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Bullets */}
                    <ul className="relative space-y-1.5 mb-5 flex-1">
                      {project.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-br ${gradients[index % gradients.length]}`} />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="relative flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 text-xs font-medium glass text-slate-300 rounded-lg border border-white/8">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
