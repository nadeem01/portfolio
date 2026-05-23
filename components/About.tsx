"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  "React / Next.js",
  "React Native",
  "Node.js / Express / NestJS",
  "PostgreSQL / MongoDB / Firebase / Supabase",
  "AWS / GCP / Azure",
  "TypeScript / JavaScript",
  "REST & GraphQL APIs / WebSockets",
  "CI/CD Pipelines / Docker / Kubernetes",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="about" className="py-24 lg:py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="section-label mb-4">The Foundation</p>
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl">
            Engineering <span className="text-accent italic font-light">precision</span> into every pixel.
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-full md:h-[600px]"
        >
          {/* Main Bio Card */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 md:row-span-2 bento-item flex flex-col justify-between group overflow-hidden relative"
          >
             <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-6">The Philosophy</h3>
              <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
                I'm a full-stack architect with 6+ years of experience turning complex business
                problems into elegant digital ecosystems. My work sits at the intersection of{" "}
                <span className="text-white font-medium">engineering precision</span> and{" "}
                <span className="text-white font-medium">visionary product thinking</span>.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                I don't just write code — I build systems. Whether it's a high-scale SaaS
                platform or a mobile application handling thousands of concurrent users, my focus is always on resilience, scalability, and impact.
              </p>
            </div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-accent/5 rounded-full blur-[60px] group-hover:bg-accent/10 transition-colors" />
          </motion.div>

          {/* Core Tech Bento */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 bento-item flex flex-col justify-center"
          >
            <p className="section-label mb-6 text-[0.6rem] opacity-50">Core Arsenal</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-[0.7rem] font-bold rounded-full border border-white/[0.05] bg-white/[0.02] text-[var(--text-secondary)] hover:border-accent hover:text-accent transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Metric Cards */}
          <motion.div 
            variants={itemVariants}
            className="bento-item flex flex-col justify-center items-center text-center group"
          >
            <span className="text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">40+</span>
            <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase tracking-widest">Global Deployments</span>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="bento-item flex flex-col justify-center items-center text-center group bg-accent/5 border-accent/20"
          >
            <span className="text-4xl font-bold text-accent mb-1 group-hover:scale-110 transition-transform">98%</span>
            <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase tracking-widest">Client Satisfaction</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
