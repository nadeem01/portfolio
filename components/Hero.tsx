"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const lightX = useSpring(mouseX, springConfig);
  const lightY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg pt-20">
      {/* Interactive Ambient Light */}
      <motion.div
        style={{
          left: lightX,
          top: lightY,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.08] rounded-full blur-[120px] pointer-events-none z-0"
      />

      {/* Decorative elements */}
      <div className="absolute top-40 left-10 w-px h-24 bg-gradient-to-b from-accent/40 to-transparent" />
      <div className="absolute bottom-40 right-10 w-px h-24 bg-gradient-to-t from-accent/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 z-10">
        <div className="max-w-5xl">
          {/* Status badge */}
          <motion.div {...fadeUp(0.2)} className="mb-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel border-white/[0.05] shadow-2xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/80 font-mono">
                Available for Q3 2026
              </span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.div {...fadeUp(0.3)}>
            <h1 className="text-6xl sm:text-7xl lg:text-9xl font-bold leading-[0.95] tracking-[-0.04em] mb-10 text-white">
              Designing <span className="text-accent italic font-light">Digital</span>
              <br />
              <span className="text-gradient">Masterpieces.</span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            {...fadeUp(0.45)}
            className="text-xl sm:text-2xl text-[var(--text-secondary)] leading-relaxed max-w-3xl mb-12 font-light"
          >
            I architect high-performance <span className="text-white font-medium">web & mobile ecosystems</span> that scale with your ambitions. Precision engineering meets visionary design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.6)}
            className="flex flex-wrap gap-6 items-center"
          >
            <a
              href="#projects"
              className="btn-premium px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest"
            >
              Explore Work
            </a>
            <a
              href="#contact"
              className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white hover:text-accent transition-colors"
            >
              The Partnership
              <span className="w-8 h-[1px] bg-white group-hover:bg-accent group-hover:w-12 transition-all duration-300" />
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            {...fadeUp(0.8)}
            className="mt-24 flex flex-wrap gap-12 lg:gap-24"
          >
            {[
              { value: "6+", label: "Years Impact" },
              { value: "40+", label: "Success Stories" },
              { value: "98%", label: "Retention" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-[10px] text-[var(--text-muted)] font-mono tracking-[0.3em] uppercase group-hover:text-[var(--text-secondary)] transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Modern gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}
