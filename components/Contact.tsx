import { personalInfo } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

const contactItems = [
  {
    gradient: "from-indigo-500 to-violet-500",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    href: `mailto:${personalInfo.email}`,
    display: personalInfo.email,
  },
  {
    gradient: "from-purple-500 to-pink-500",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    href: `tel:${personalInfo.phone}`,
    display: personalInfo.phone,
  },
  {
    gradient: "from-cyan-500 to-blue-500",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: "LinkedIn",
    href: personalInfo.linkedin,
    display: "linkedin.com/in/lyle-ladonga",
    external: true,
  },
  {
    gradient: "from-amber-500 to-orange-500",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    href: null,
    display: personalInfo.location,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* bg glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Contact</p>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-16 h-1 rounded-full mb-16" style={{ background: "linear-gradient(90deg,#6366f1,#f472b6)" }} />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <ScrollReveal>
            <div className="glass-card border border-white/5 rounded-2xl p-8">
              <h3 className="text-2xl font-black text-white mb-4">
                Let&apos;s work <span className="text-gradient">together</span> ✨
              </h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                I&apos;m currently open to new opportunities — whether it&apos;s a full-time
                role, freelance project, or collaboration. If you have something in
                mind or just want to say hi, my inbox is always open.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                Especially interested in roles involving web development, systems
                analysis, UI/UX design, or anything at the intersection of
                technology and real-world problem solving.
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-white glow-hover transition-all duration-300"
                style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6,#a855f7)" }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Say Hello 👋
              </a>
            </div>
          </ScrollReveal>

          {/* Right: contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item, i) => (
              <ScrollReveal key={item.label} delay={(i % 4) as 0|1|2|3|4}>
                <div className="group">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 glass-card border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition-all duration-200 card-hover"
                    >
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} p-0.5 flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <div className="w-full h-full rounded-[9px] bg-[#0d1320] flex items-center justify-center text-slate-200">
                          {item.icon}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{item.label}</p>
                        <p className="text-slate-200 text-sm font-medium truncate group-hover:text-indigo-300 transition-colors">{item.display}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 glass-card border border-white/5 rounded-2xl p-5">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} p-0.5 flex-shrink-0`}>
                        <div className="w-full h-full rounded-[9px] bg-[#0d1320] flex items-center justify-center text-slate-200">
                          {item.icon}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{item.label}</p>
                        <p className="text-slate-200 text-sm font-medium truncate">{item.display}</p>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Lyle Ashley Monterola Ladonga. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm">
            Built with{" "}
            <span className="text-gradient-subtle font-semibold">Next.js</span>
            {" "}&amp;{" "}
            <span className="text-gradient-subtle font-semibold">Tailwind CSS</span>
            {" "}✨
          </p>
        </div>
      </div>
    </section>
  );
}
