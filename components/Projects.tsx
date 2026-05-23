"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    tag: "Transport / Booking Platform",
    title: "GoSawari — Intercity Travel Booking Platform",
    problem:
      "Traditional travel booking process was fragmented, relying on manual schedules and offline coordination between passengers and operators.",
    solution:
      "Built a modern web platform to streamline intercity travel discovery, booking, and scheduling with a clean user experience and responsive design.",
    impact:
      "Improved booking accessibility and simplified trip discovery for end users and operators.",
    stack: ["React", "Node.js", "REST APIs", "MongoDB"],
    year: "2025",
    color: "#c8a96e",
    link: "https://www.gosawari.com/",
  },
  {
    tag: "Food / Restaurant Platform",
    title: "OPTP — Fast Food Brand Web Experience",
    problem:
      "A large food chain needed a modern digital presence to improve online visibility and streamline product/menu discovery.",
    solution:
      "Developed a high-performance restaurant website with optimized menu browsing, location discovery, and mobile-first UX.",
    impact:
      "Enhanced online customer experience and improved brand accessibility across digital channels.",
    stack: ["Next.js", "Responsive UI", "API Integration"],
    year: "2024",
    color: "#7eb8c8",
    link: "https://www.optp.pk/",
  },
  {
    tag: "Logistics / Driver Management",
    title: "DriverFly — Driver & Logistics Platform",
    problem:
      "Logistics coordination between drivers and operations teams lacked real-time tracking and efficient task allocation.",
    solution:
      "Built a driver-focused platform enabling route handling, trip management, and structured communication between drivers and admin panels.",
    impact:
      "Improved operational coordination and reduced manual dispatch dependency.",
    stack: ["React", "Node.js", "Socket.io", "MongoDB"],
    year: "2024",
    color: "#8ec87e",
    link: "https://driverfly.co/",
  },
  {
    tag: "Food Ordering / Brand Platform",
    title: "Yumzle — Modern Food Ordering Web Experience",
    problem:
      "The brand needed a modern, conversion-focused ordering experience with better UI/UX compared to traditional food ordering flows.",
    solution:
      "Designed and developed a visually rich, mobile-optimized food ordering platform with smooth navigation and product presentation.",
    impact:
      "Improved user engagement and simplified ordering journey for customers.",
    stack: ["Webflow", "UI/UX Design", "Frontend Optimization"],
    year: "2024",
    color: "#c87eb8",
    link: "https://yumzle-7uki.webflow.io/",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
       {/* Decorative gradient */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.02] rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <p className="section-label mb-4">Selected Works</p>
          <h2 className="text-4xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Real solutions <br />
            <span className="text-gradient">measurable impact.</span>
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative flex flex-col p-8 rounded-[2rem] glass-panel border-white/[0.05] hover:border-accent/30 hover:bg-white/[0.03] transition-all duration-500"
            >
              {/* Card Background Glow */}
               <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2rem]" />

              {/* Tag + Year */}
              <div className="flex justify-between items-center mb-8 relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono" style={{ color: project.color }}>
                  {project.tag}
                </span>
                <span className="text-[10px] text-[var(--text-muted)] font-mono">{project.year}</span>
              </div>

              {/* Title */}
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6 group-hover:text-accent transition-colors duration-300 relative z-10">
                {project.title}
              </h3>

              {/* Narratives */}
              <div className="space-y-6 flex-grow relative z-10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-accent/60 mb-2 font-mono">The Challenge</p>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{project.problem}</p>
                </div>
                <div>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-accent/60 mb-2 font-mono">The Architecture</p>
                   <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Stack & Link */}
              <div className="mt-10 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row sm:items-end justify-between gap-6 relative z-10">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-[10px] font-bold rounded-full border border-white/[0.08] bg-white/[0.02] text-[var(--text-muted)] group-hover:text-[var(--text-secondary)] group-hover:border-white/[0.15] transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:text-accent transition-colors"
                >
                  Live Preview
                  <span className="text-lg">↗</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}