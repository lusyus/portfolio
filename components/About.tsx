import { personalInfo } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  {
    gradient: "from-indigo-500/20 to-violet-500/10",
    border: "border-indigo-500/20",
    iconColor: "text-indigo-400",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    label: "Full-Stack Dev",
    desc: "Next.js · PHP · MySQL",
  },
  {
    gradient: "from-purple-500/20 to-pink-500/10",
    border: "border-purple-500/20",
    iconColor: "text-purple-400",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    label: "UI/UX Design",
    desc: "Figma · User-centered",
  },
  {
    gradient: "from-cyan-500/20 to-blue-500/10",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    label: "Data Analytics",
    desc: "Power BI · Modeling",
  },
  {
    gradient: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Project Manager",
    desc: "Agile · SDLC · Trello",
  },
];

const funFacts = [
  "🎓 BS Information Systems graduate",
  "🌏 Based in Iligan City, Philippines",
  "💡 Loves turning ideas into real products",
  "🛠 Built 4+ web projects from scratch",
  "🗣 Fluent in English, Filipino & Cebuano",
  "🔬 Passionate about Operations Research",
  "✏️ UI/UX enthusiast & Figma power user",
  "🚀 Deployed on Vercel & Netlify",
  "📊 Data nerd with Power BI skills",
  "🤝 Team player & cross-functional collaborator",
];

export default function About() {
  const doubled = [...funFacts, ...funFacts];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* subtle bg tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

        {/* Section header */}
        <ScrollReveal>
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">About Me</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            Who I <span className="text-gradient">Am</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#6366f1,#a855f7)" }} />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text */}
          <ScrollReveal>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              {personalInfo.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {["🧩 Problem Solver", "⚡ Fast Learner", "🤝 Team Player", "🔄 Adaptable"].map((trait) => (
                <span
                  key={trait}
                  className="glass px-4 py-1.5 text-sm font-medium text-indigo-200 rounded-full border border-indigo-500/20"
                >
                  {trait}
                </span>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-400">
                <span className="w-9 h-9 glass rounded-lg flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <span className="w-9 h-9 glass rounded-lg flex items-center justify-center text-purple-400 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 7v-7m0 0l6.16-3.422" />
                  </svg>
                </span>
                <span>BS Information Systems — MSU-IIT, Class of 2026</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <ScrollReveal key={item.label} delay={(i % 4) as 0|1|2|3|4}>
                <div className={`relative glass-card rounded-2xl p-5 card-hover group overflow-hidden border ${item.border}`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
                  <div className={`relative z-10 w-11 h-11 rounded-xl glass flex items-center justify-center ${item.iconColor} mb-4`}>
                    {item.icon}
                  </div>
                  <h3 className="relative z-10 text-white font-bold text-sm mb-1">{item.label}</h3>
                  <p className="relative z-10 text-slate-400 text-xs">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Fun facts marquee */}
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl glass-card border border-white/5 py-4">
            <div className="marquee-track">
              {doubled.map((fact, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-6 text-sm text-slate-400 whitespace-nowrap"
                >
                  {fact}
                  <span className="w-1 h-1 rounded-full bg-indigo-500/40 mx-3" />
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
