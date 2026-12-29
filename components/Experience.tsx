"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const experience = [
  { period: "CURRENT", company: "Growthable / Xovera", role: "AI solutions & automation" },
  { period: "2023 — 2025", company: "HL Pro Tools", role: "Automation specialist & operations" },
  { period: "2021 — 2023", company: "LeadstoROI / SaaS Coaching Academy", role: "CRM support & integrations" },
  { period: "2020 — 2021", company: "Leadific", role: "Technical support & automation" },
  { period: "2014 — 2020", company: "Utecho", role: "Technical & design support" },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".experience-row").forEach((row) => {
        gsap.fromTo(row, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: row, start: "top 88%" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="px-5 sm:px-8 lg:px-14 py-24 border-t border-line">
      <div className="flex justify-between items-baseline mb-12 gap-4 flex-wrap">
        <h2 className="font-display font-extrabold text-[clamp(28px,4vw,44px)] tracking-[-0.02em] uppercase">Professional experience</h2>
        <span className="font-mono text-xs text-text-faint">CRM · AI · AUTOMATION · DIGITAL SYSTEMS</span>
      </div>
      <div>
        {experience.map((item, i) => (
          <div key={item.company} className={`experience-row result-row group relative grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 sm:gap-6 items-center py-6 border-t border-line ${i === experience.length - 1 ? "border-b" : ""}`}>
            <div className="result-row-bg absolute inset-x-[-1.25rem] sm:inset-x-[-2rem] lg:inset-x-[-3.5rem] inset-y-0 pointer-events-none" />
            <div className="result-row-accent absolute left-[-1.25rem] sm:left-[-2rem] lg:left-[-3.5rem] top-0 bottom-0 w-[2px] bg-accent scale-y-0 origin-center pointer-events-none" />
            <div className="relative z-[1]">
              <div className="result-name text-[clamp(18px,2.2vw,26px)] font-semibold tracking-[-0.01em] transition-colors duration-300">{item.company}</div>
              <p className="font-mono text-xs text-text-faint mt-1">{item.role}</p>
            </div>
            <span className="relative z-[1] font-mono text-[13px] text-accent sm:text-right sm:min-w-[140px]">{item.period}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
