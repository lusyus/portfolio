import { education } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const coursework = [
  "Systems Analysis & Design",
  "Database Management",
  "Web Development",
  "Operations Research",
  "Project Management",
  "UI/UX Design",
  "Data Structures",
  "Information Systems",
  "Project Manager",
  "Entrepreneurship",
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Education</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            Academic <span className="text-gradient">Background</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#f59e0b,#f472b6)" }} />
        </ScrollReveal>

        {education.map((edu, i) => (
          <ScrollReveal key={i}>
            <div className="glass-card border border-white/5 rounded-2xl overflow-hidden card-hover group">
              {/* top accent */}
              <div className="h-1" style={{ background: "linear-gradient(90deg,#f59e0b,#f472b6,#a855f7)" }} />

              <div className="p-8 flex flex-col sm:flex-row gap-8">
                {/* Icon */}
                <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/20 to-pink-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2}
                      d="M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-white font-black text-2xl leading-snug group-hover:text-gradient transition-all">
                        {edu.degree}
                      </h3>
                      <p className="text-amber-400 font-semibold mt-1">{edu.institution}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 glass text-slate-400 text-xs px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {edu.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-5">
                    <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {edu.location}
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Relevant Coursework</p>
                    <div className="flex flex-wrap gap-2">
                      {coursework.map((course) => (
                        <span key={course} className="px-3 py-1 glass text-slate-300 text-xs rounded-lg border border-white/8 hover:border-amber-500/30 hover:text-amber-300 transition-colors cursor-default">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
