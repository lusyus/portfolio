import { experiences } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const dotColors = [
  { dot: "bg-indigo-500", shadow: "shadow-indigo-500/60", tag: "bg-indigo-500/10 border-indigo-500/25 text-indigo-300" },
  { dot: "bg-purple-500", shadow: "shadow-purple-500/60", tag: "bg-purple-500/10 border-purple-500/25 text-purple-300" },
  { dot: "bg-cyan-500",   shadow: "shadow-cyan-500/60",   tag: "bg-cyan-500/10   border-cyan-500/25   text-cyan-300"   },
  { dot: "bg-pink-500",   shadow: "shadow-pink-500/60",   tag: "bg-pink-500/10   border-pink-500/25   text-pink-300"   },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <p className="text-purple-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Experience</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            What I&apos;ve <span className="text-gradient">Done</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#8b5cf6,#f472b6)" }} />
        </ScrollReveal>

        <div className="relative">
          {/* Vertical gradient line */}
          <div className="absolute left-[19px] sm:left-[27px] top-4 bottom-4 w-px"
            style={{ background: "linear-gradient(180deg, #6366f1 0%, #a855f7 50%, #f472b6 100%)", opacity: 0.3 }} />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const colors = dotColors[index % dotColors.length];
              return (
                <ScrollReveal key={index} delay={(Math.min(index, 4)) as 0|1|2|3|4}>
                  <div className="relative flex gap-6 sm:gap-10 pl-12 sm:pl-20">
                    {/* Timeline dot */}
                    <div className={`absolute left-2.5 sm:left-5 top-6 w-4 h-4 rounded-full ${colors.dot} border-2 border-[#070b14] z-10 shadow-lg ${colors.shadow}`} />

                    {/* Card */}
                    <div className="flex-1 glass-card rounded-2xl p-6 card-hover group border border-white/5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-white font-bold text-lg group-hover:text-gradient transition-all leading-snug">
                            {exp.role}
                          </h3>
                          <p className="text-indigo-400 font-medium text-sm mt-0.5">{exp.company}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-slate-400 text-xs glass px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span key={tag} className={`px-3 py-1 text-xs rounded-full border font-medium ${colors.tag}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
