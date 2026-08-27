"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    let x = -500;
    let y = -500;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(99,102,241,0.06) 0%, transparent 70%)`;
    };

    const onLeave = () => {
      el.style.background = "none";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={canvasRef}
      id="cursor-spotlight"
      className="fixed inset-0 z-[9999] pointer-events-none"
    />
  );
}
