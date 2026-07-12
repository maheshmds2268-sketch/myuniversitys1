"use client";

import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function SuccessStories() {
  return (
    <section id="success" className="section-padding">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="mb-12">
            <span className="text-caption mb-3 block">Success Wall</span>
            <h2 className="text-display-md text-foreground mb-2">
              Their stories, your inspiration
            </h2>
            <p className="text-body max-w-lg">
              Real career transformations from professionals who took the leap.
            </p>
          </motion.div>
        </motion.div>

        {/* Horizontal scroll */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory scroll-smooth">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex gap-5 w-max"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={staggerItem}
                className="w-[340px] sm:w-[380px] shrink-0 snap-start"
              >
                <div className="card-base h-full p-6 sm:p-7 flex flex-col">
                  {/* Career Journey */}
                  <div className="flex items-center flex-wrap gap-1.5 mb-5 text-[0.75rem] font-medium text-secondary">
                    <span className="px-2 py-0.5 rounded-md bg-foreground/[0.04]">{t.previousRole}</span>
                    <ArrowRight className="w-3 h-3 text-secondary-light" />
                    <span className="px-2 py-0.5 rounded-md bg-foreground/[0.04]">{t.program}</span>
                    <ArrowRight className="w-3 h-3 text-secondary-light" />
                    <span className="px-2 py-0.5 rounded-md bg-accent/[0.08] text-accent">{t.role}</span>
                  </div>

                  {/* Quote */}
                  <div className="relative flex-1 mb-5">
                    <Quote className="w-6 h-6 text-foreground/[0.06] absolute -top-1 -left-1" />
                    <p className="text-[0.875rem] text-secondary leading-relaxed pl-4">
                      {t.quote}
                    </p>
                  </div>

                  {/* Salary Growth Badge */}
                  <div className="mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/[0.08] text-success text-[0.8rem] font-semibold">
                      ↑ {t.salaryGrowth} Salary Growth
                    </span>
                  </div>

                  {/* Author */}
                  <div className="pt-4 border-t border-border flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-foreground/[0.06] flex items-center justify-center text-[0.7rem] font-bold text-secondary">
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="text-[0.85rem] font-semibold text-foreground">{t.name}</div>
                      <div className="text-[0.75rem] text-secondary-light">
                        {t.role} at {t.company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
