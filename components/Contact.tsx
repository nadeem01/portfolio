"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const email = "nadeemstudio@proton.me";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-8">The Partnership</p>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl lg:text-8xl font-bold tracking-tight text-white leading-none mb-10"
          >
            Have a blueprint? <br />
            <span className="text-gradient italic font-light">Let's build the vision.</span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[var(--text-secondary)] text-xl lg:text-2xl mb-16 leading-relaxed max-w-2xl mx-auto font-light"
          >
            I architect a limited number of high-impact systems each quarter. 
            Send a brief and let's discuss the technical strategy.
          </motion.p>

          {/* Email CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24"
          >
            <a
              href={`mailto:${email}`}
              className="btn-premium px-12 py-6 rounded-full text-sm font-bold uppercase tracking-widest flex items-center gap-3 transition-all duration-500 hover:scale-105 shadow-2xl"
            >
               Initiate Discussion
               <span className="text-lg">→</span>
            </a>

            <button
              onClick={handleCopy}
              className="px-12 py-6 rounded-full text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-white border border-white/10 hover:border-white/20 transition-all duration-300 glass-panel"
            >
              {copied ? "Address Copied" : email}
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-12 justify-center border-t border-white/[0.03] pt-12"
          >
            {[
              "High Integrity Strategy",
              "Scalable Architecture",
              "Global Performance Standards",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-[0.2em] font-mono hover:text-accent transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
