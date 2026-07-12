"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Shield, TrendingUp, Globe2 } from "lucide-react";
import { countries } from "@/data/countries";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function CountryExperience() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section className="section-padding">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="mb-12">
            <span className="text-caption mb-3 block">Study Abroad</span>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-display-md text-foreground mb-2">
                  Your world, your classroom
                </h2>
                <p className="text-body max-w-lg">
                  Explore study destinations across 14 countries with visa support, scholarships, and PR pathways.
                </p>
              </div>
              <Link
                href="/countries"
                className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-accent hover:underline underline-offset-4 shrink-0"
              >
                All countries <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {countries.map((country) => (
              <motion.div
                key={country.id}
                variants={staggerItem}
                className="relative"
                onMouseEnter={() => setExpanded(country.id)}
                onMouseLeave={() => setExpanded(null)}
              >
                <div className="card-base p-5 sm:p-6 h-full cursor-pointer group">
                  {/* Flag + Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{country.flag}</span>
                    <div>
                      <h3 className="text-[0.95rem] font-semibold text-foreground group-hover:text-accent transition-colors">
                        {country.name}
                      </h3>
                      <span className="text-[0.75rem] text-secondary-light">
                        {country.programCount} programs
                      </span>
                    </div>
                  </div>

                  {/* Key Stats */}
                  <div className="space-y-2.5 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[0.8rem] text-secondary">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Avg Salary
                      </span>
                      <span className="text-[0.8rem] font-semibold text-foreground">
                        {country.avgSalary}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[0.8rem] text-secondary">
                        <Shield className="w-3.5 h-3.5" />
                        Visa Score
                      </span>
                      <div className="flex gap-0.5">
                        {[...Array(10)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-3 rounded-full ${i < country.visaScore ? "bg-accent" : "bg-foreground/[0.06]"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[0.8rem] text-secondary">
                        <Globe2 className="w-3.5 h-3.5" />
                        PR Path
                      </span>
                      <span className="text-[0.75rem] font-medium text-foreground">
                        {country.prOpportunities}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[0.8rem] text-secondary">
                        <Briefcase className="w-3.5 h-3.5" />
                        Jobs Index
                      </span>
                      <span className="text-[0.8rem] font-semibold text-foreground">
                        {country.employmentIndex}/100
                      </span>
                    </div>
                  </div>

                  {/* Scholarship */}
                  <span className="badge badge-success text-[0.7rem]">
                    Scholarship: {country.scholarshipRate}
                  </span>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {expanded === country.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-border">
                          <ul className="space-y-1.5">
                            {country.highlights.map((h, i) => (
                              <li key={i} className="flex items-center gap-2 text-[0.8rem] text-secondary">
                                <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={`/countries#${country.slug}`}
                            className="inline-flex items-center gap-1 mt-3 text-[0.8rem] font-medium text-accent hover:underline"
                          >
                            Explore {country.name} <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
