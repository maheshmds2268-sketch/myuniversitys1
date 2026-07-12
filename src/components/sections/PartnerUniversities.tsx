"use client";

import { motion } from "framer-motion";
import { universities } from "@/data/universities";
import { fadeInUp, viewportOnce } from "@/lib/animations";

export default function PartnerUniversities() {
  const row1 = universities.slice(0, 10);
  const row2 = universities.slice(10);

  return (
    <section className="section-padding overflow-hidden">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="text-center mb-12"
      >
        <span className="text-caption mb-3 block">Our Partners</span>
        <h2 className="text-display-md text-foreground">
          25+ World-Class Universities
        </h2>
      </motion.div>

      {/* Row 1 - left to right */}
      <div className="marquee-mask mb-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...row1, ...row1, ...row1].map((uni, i) => (
            <div
              key={i}
              className="mx-4 px-6 py-3 rounded-xl border border-border bg-card flex items-center gap-3 shrink-0 hover:border-border-strong hover:shadow-sm transition-all cursor-default"
            >
              <div className="w-8 h-8 rounded-lg bg-foreground/[0.04] flex items-center justify-center text-[0.7rem] font-bold text-secondary shrink-0">
                {uni.shortName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-[0.8rem] font-semibold text-foreground whitespace-nowrap">{uni.shortName}</div>
                <div className="text-[0.7rem] text-secondary-light">{uni.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - right to left */}
      <div className="marquee-mask overflow-hidden">
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {[...row2, ...row1, ...row2].map((uni, i) => (
            <div
              key={i}
              className="mx-4 px-6 py-3 rounded-xl border border-border bg-card flex items-center gap-3 shrink-0 hover:border-border-strong hover:shadow-sm transition-all cursor-default"
            >
              <div className="w-8 h-8 rounded-lg bg-foreground/[0.04] flex items-center justify-center text-[0.7rem] font-bold text-secondary shrink-0">
                {uni.shortName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-[0.8rem] font-semibold text-foreground whitespace-nowrap">{uni.shortName}</div>
                <div className="text-[0.7rem] text-secondary-light">{uni.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
