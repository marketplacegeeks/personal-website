"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const roles = [
  {
    company: "Gravity-Zero (FleetMind)",
    role: "AI Product Lead",
    period: "2023 – Present",
    location: "Dubai, UAE",
    bullets: [
      "Built FleetMind solo — a full-stack fleet management system for 600+ trucks, shipped in 6 weeks",
      "AI pipelines extract and structure data from fuel receipts and maintenance logs",
      "Enabled real-time cost-per-km tracking and predictive maintenance alerts",
    ],
  },
  {
    company: "Landmark Group (Centrepoint)",
    role: "Senior Product Manager — AI & E-commerce",
    period: "2021 – 2023",
    location: "Dubai, UAE",
    bullets: [
      "Led Content Ginie — generative AI platform converting raw product images into model-quality visuals",
      "Reduced shoot-to-live timeline from 12 days to 7 days across thousands of SKUs",
      "Drove AED 220M marketplace GMV; managed 0→1 product launches across the region",
    ],
  },
  {
    company: "ScouterZero (Self-founded)",
    role: "Founder & Builder",
    period: "2023 – Present",
    location: "Remote",
    bullets: [
      "Built and launched an AI career intelligence platform for Product Managers",
      "Reached 6,945 sign-ups and 104k visits in the first 30 days",
      "Distributed scraping + LLM pipeline surfaces high-signal PM jobs with direct recruiter contacts",
    ],
  },
  {
    company: "SpendZero (Self-founded)",
    role: "Founder & Builder",
    period: "2024 – Present",
    location: "Remote",
    bullets: [
      "Privacy-first fintech analyzer pulling statements directly from Gmail via secure pipelines",
      "LLM-based categorization engine achieves 95%+ accuracy — no third-party aggregators",
      "Replaces static rules with adaptive LLM reasoning for contextual transaction understanding",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold text-[#2D7B69] uppercase tracking-widest mb-2">
            Experience
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
            10 years of building & shipping
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-[#D4E2DA] hidden md:block" />

          <div className="flex flex-col gap-10">
            {roles.map((role, i) => (
              <motion.div
                key={role.company}
                className="md:pl-8 relative"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="absolute left-[-4.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#2D7B69] hidden md:block" />

                <div className="bg-[#EEF2EE] border border-[#D4E2DA] rounded-2xl p-6 hover:border-[#2D7B69]/50 hover:shadow-md transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#1A1A1A]">
                        {role.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#2D7B69]">
                        {role.company}
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-0.5 shrink-0">
                      <span className="text-sm font-medium text-[#6B7A72]">
                        {role.period}
                      </span>
                      <span className="text-xs text-[#8A9E96]">
                        {role.location}
                      </span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2D7B69] shrink-0" />
                        <span className="text-sm text-[#6B7A72] leading-relaxed">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
