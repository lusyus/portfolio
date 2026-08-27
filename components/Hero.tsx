"use client";

import { useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/resume";

const ROLES = [
  "Web Developer",
  "UI/UX Designer",
  "Systems Analyst",
  "Project Manager",
  "Problem Solver",
];

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words, speed, pause]);

  return text;
}

/* Floating particles canvas */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      color: string;
    }

    const COLORS = ["#6366f1", "#a78bfa", "#f472b6", "#818cf8"];
    const COUNT = 55;

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.5 + 0.15,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      // draw faint connecting lines
      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
    />
  );
}

export default function Hero() {
  const role = useTypewriter(ROLES);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden aurora-bg">
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Floating gradient orbs */}
      <div className="absolute top-[15%] left-[10%] w-[500px] h-[500px] bg-indigo-600/8 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-[10%] right-[8%]  w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[100px] animate-float-2 pointer-events-none" />
      <div className="absolute top-[55%] left-[55%]  w-[300px] h-[300px] bg-pink-600/6  rounded-full blur-[90px]  animate-float-3 pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(148,163,184,0.6) 1px, transparent 0)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Status badge */}
        <div className="animate-fade-up inline-flex items-center gap-2 glass px-5 py-2 rounded-full text-sm text-indigo-300 mb-8 shadow-lg shadow-indigo-500/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="animate-fade-up delay-100 text-5xl sm:text-6xl lg:text-8xl font-black mb-4 leading-[1.05] tracking-tight">
          <span className="text-white">Hi, I&apos;m </span>
          <span className="text-gradient">Lyle</span>
          <span className="text-white">.</span>
        </h1>

        {/* Typewriter role */}
        <div className="animate-fade-up delay-200 h-10 sm:h-12 flex items-center justify-center mb-4">
          <span className="text-xl sm:text-2xl font-semibold text-slate-300">
            {role}
          </span>
          <span className="ml-0.5 text-indigo-400 text-2xl animate-blink">|</span>
        </div>

        {/* Tagline pills */}
        <div className="animate-fade-up delay-300 flex flex-wrap items-center justify-center gap-2 mb-8">
          {["Web Dev", "UI/UX", "Systems Analysis", "Project Management"].map((t) => (
            <span key={t} className="glass px-3 py-1 text-xs font-medium text-slate-300 rounded-full">
              {t}
            </span>
          ))}
        </div>

        {/* Summary */}
        <p className="animate-fade-up delay-400 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Building practical technology solutions with a focus on clean code,
          thoughtful design, and real-world impact.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-500 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={() => scrollTo("projects")}
            className="group relative w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white overflow-hidden glow-hover"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h7" />
              </svg>
              View Projects
            </span>
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="w-full sm:w-auto px-8 py-3.5 glass rounded-xl font-semibold text-slate-200 hover:text-white hover:border-indigo-500/40 transition-all duration-200"
          >
            Contact Me
          </button>
        </div>

    

        {/* Scroll indicator */}
        <div className="absolute bottom--20 left-1/2 -translate-x-1/2">
          <button
            onClick={() => scrollTo("about")}
            aria-label="Scroll down"
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-400 transition-colors"
          >
            <span className="text-xs font-medium tracking-widest uppercase text-slate-600">scroll</span>
            <svg
              className="w-5 h-5 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
