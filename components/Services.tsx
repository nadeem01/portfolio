"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "Web Applications",
    description:
      "High-performance SaaS platforms, marketplaces, and web apps built with modern stacks. Designed for speed, scalability, and seamless user experience.",
    deliverables: [
      "SaaS Products",
      "E-commerce Platforms",
      "Customer Portals",
      "Admin Dashboards",
      "API Development",
    ],
    highlight: "From MVP to production-scale in weeks, not months.",
  },
  {
    number: "02",
    title: "Mobile Applications",
    description:
      "Cross-platform iOS & Android apps using React Native. One codebase, native performance, shipped to both app stores with confidence.",
    deliverables: [
      "iOS & Android Apps",
      "Cross-Platform Dev",
      "App Store Deployment",
      "Push Notifications",
      "Offline Support",
    ],
    highlight: "Pixel-perfect UI with native-feel interactions.",
  },
  {
    number: "03",
    title: "Business Systems",
    description:
      "Custom CRMs, internal tools, workflow automations, and dashboards that eliminate manual processes and surface data that drives decisions.",
    deliverables: [
      "Custom CRM Systems",
      "Analytics Dashboards",
      "Workflow Automation",
      "Third-party Integrations",
      "Reporting Tools",
    ],
    highlight: "Turn hours of manual work into seconds of automation.",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      {/* Decorative center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/[0.01] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20"
        >
          <div className="max-w-2xl">
            <p className="section-label mb-4">Expertise</p>
            <h2 className="text-4xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]">
              Architecting <br />
              <span className="text-accent italic font-light">Digital Advantage.</span>
            </h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-sm text-lg leading-relaxed md:text-right font-light">
            I don't just ship features; I engineer strategic assets designed for longevity and scale.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl glass-panel p-10 flex flex-col hover:border-accent/30 transition-all duration-500 overflow-hidden"
            >
              {/* Subtle background number */}
              <div className="absolute -top-4 -right-4 text-9xl font-bold text-white/[0.02] group-hover:text-accent/[0.03] transition-colors pointer-events-none">
                {service.number}
              </div>

              {/* Icon / Action */}
              <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center mb-10 group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-300">
                <svg
                  className="w-5 h-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[var(--text-secondary)] leading-relaxed mb-8 font-light">
                {service.description}
              </p>

              {/* Deliverables */}
              <div className="space-y-3 mb-10 flex-1">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    <span className="w-1.5 h-[1px] bg-accent" />
                    {item}
                  </div>
                ))}
              </div>

              {/* Highlight */}
              <div className="pt-8 border-t border-white/[0.05]">
                <p className="text-[10px] text-accent font-bold uppercase tracking-[0.2em] italic">
                   {service.highlight}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
