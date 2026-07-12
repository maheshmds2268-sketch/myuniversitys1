"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calculator, IndianRupee } from "lucide-react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const scholarshipPrograms = [
  { name: "MBA — Liverpool Business School", baseCost: 800000, maxScholarship: 30 },
  { name: "MBA — Golden Gate University", baseCost: 1200000, maxScholarship: 40 },
  { name: "MBA — Edgewood University", baseCost: 600000, maxScholarship: 50 },
  { name: "M.S. AI & ML — IIIT Bangalore", baseCost: 900000, maxScholarship: 20 },
  { name: "MBA — Paris School of Business", baseCost: 1000000, maxScholarship: 35 },
  { name: "DBA — Golden Gate University", baseCost: 2000000, maxScholarship: 40 },
];

export default function ScholarshipSection() {
  const [selectedProgram, setSelectedProgram] = useState(0);
  const [scholarshipPct, setScholarshipPct] = useState(20);

  const program = scholarshipPrograms[selectedProgram];
  const savings = Math.round(program.baseCost * scholarshipPct / 100);
  const finalCost = program.baseCost - savings;
  const emi = Math.round(finalCost / 12);

  return (
    <section id="scholarships" className="section-padding bg-foreground/[0.02]">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="text-center mb-14">
            <span className="text-caption mb-3 block">Scholarships</span>
            <h2 className="text-display-md text-foreground mb-3">
              Education that fits your budget
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto">
              Scholarships up to 50% available. Use our calculator to estimate your investment.
            </p>
          </motion.div>

          <motion.div variants={staggerItem}>
            <div className="max-w-3xl mx-auto card-elevated p-6 sm:p-8 lg:p-10">
              {/* Program Selector */}
              <div className="mb-8">
                <label className="block text-[0.8rem] font-medium text-secondary mb-2">
                  Select Program
                </label>
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-[0.9rem] text-foreground focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                >
                  {scholarshipPrograms.map((p, i) => (
                    <option key={i} value={i}>{p.name}</option>
                  ))}
                </select>
              </div>

              {/* Scholarship Slider */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[0.8rem] font-medium text-secondary">
                    Scholarship Percentage
                  </label>
                  <span className="text-lg font-bold text-accent">
                    {scholarshipPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={program.maxScholarship}
                  value={scholarshipPct}
                  onChange={(e) => setScholarshipPct(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer bg-foreground/[0.06] accent-accent"
                />
                <div className="flex justify-between text-[0.7rem] text-secondary-light mt-1">
                  <span>0%</span>
                  <span>Max: {program.maxScholarship}%</span>
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-accent/[0.05] border border-accent/10">
                  <div className="flex items-center gap-1.5 text-[0.75rem] text-accent font-medium mb-1">
                    <IndianRupee className="w-3.5 h-3.5" />
                    You Save
                  </div>
                  <div className="text-xl font-bold text-foreground">
                    ₹{(savings / 100000).toFixed(1)}L
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-1.5 text-[0.75rem] text-secondary font-medium mb-1">
                    <Calculator className="w-3.5 h-3.5" />
                    Final Cost
                  </div>
                  <div className="text-xl font-bold text-foreground">
                    ₹{(finalCost / 100000).toFixed(1)}L
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-1.5 text-[0.75rem] text-secondary font-medium mb-1">
                    <Calculator className="w-3.5 h-3.5" />
                    EMI (12 months)
                  </div>
                  <div className="text-xl font-bold text-foreground">
                    ₹{Math.round(emi / 1000)}K/mo
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-success/[0.05] border border-success/10">
                  <div className="flex items-center gap-1.5 text-[0.75rem] text-success font-medium mb-1">
                    <Award className="w-3.5 h-3.5" />
                    Scholarship
                  </div>
                  <div className="text-xl font-bold text-foreground">
                    {scholarshipPct}% Off
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border">
                <span className="badge badge-success">Merit Based</span>
                <span className="badge badge-accent">Early Application</span>
                <span className="badge badge-neutral">Corporate Sponsorship</span>
                <span className="badge badge-neutral">Need Based</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
