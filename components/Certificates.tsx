import { certificates } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const badgeGradients = [
  "from-indigo-500 to-violet-500",
  "from-purple-500 to-pink-500",
  "from-cyan-500 to-blue-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <p className="text-rose-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Certificates &amp; Awards</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            <span className="text-gradient">Recognitions</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#f43f5e,#a855f7)" }} />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, index) => (
            <ScrollReveal key={index} delay={(index % 4) as 0|1|2|3|4}>
              <div className="group glass-card border border-white/5 rounded-2xl overflow-hidden card-hover relative flex flex-col">
                {/* colored top strip */}
                <div className={`h-1 bg-gradient-to-r ${badgeGradients[index % badgeGradients.length]}`} />

                {/* Glow orb */}
                <div className={`absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 bg-gradient-to-br ${badgeGradients[index % badgeGradients.length]}`} />

                <div className="relative p-5 flex flex-col flex-1">
                  {/* Badge icon */}
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${badgeGradients[index % badgeGradients.length]} p-0.5 mb-4 group-hover:scale-110 transition-transform`}>
                    <div className="w-full h-full rounded-[9px] bg-[#0d1320] flex items-center justify-center">
                      <svg className="w-5 h-5 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-white font-semibold text-sm leading-snug mb-1 flex-1 group-hover:text-gradient transition-all">
                    {cert.title}
                  </h3>

                  {"issuer" in cert && cert.issuer && (
                    <p className="text-indigo-400 text-xs mt-1 mb-2">{cert.issuer}</p>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                    <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {cert.date}
                    </span>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                      cert.type === "Completion"
                        ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
                        : "bg-amber-500/15 border border-amber-500/30 text-amber-300"
                    }`}>
                      {cert.type}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
