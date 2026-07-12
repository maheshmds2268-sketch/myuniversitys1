"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import { categories } from "@/data/categories";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function ProgramCategories() {
  return (
    <section className="section-padding bg-foreground/[0.02]">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="mb-12">
            <span className="text-caption mb-3 block">What We Offer</span>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="text-display-md text-foreground max-w-lg">
                Programs for every ambition
              </h2>
              <Link
                href="/programs"
                className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-accent hover:underline underline-offset-4"
              >
                View all programs <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {categories.map((cat) => (
              <motion.div
                key={cat.id}
                variants={staggerItem}
                className={`
                  ${cat.size === "large" ? "col-span-2 row-span-2" :
                    cat.size === "medium" ? "col-span-2 md:col-span-1 row-span-1" :
                    "col-span-1 row-span-1"
                  }
                `}
              >
                <Link
                  href={`/programs/${cat.slug}`}
                  className={`
                    group relative block h-full rounded-2xl border border-border bg-card overflow-hidden
                    hover:border-border-strong hover:shadow-lg transition-all duration-300
                    ${cat.size === "large" ? "p-7 sm:p-8" : "p-5 sm:p-6"}
                  `}
                >
                  {/* Accent stripe */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[3px] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left"
                    style={{ backgroundColor: cat.color }}
                  />

                  {/* Icon */}
                  <div className={`text-${cat.size === "large" ? "3xl" : "2xl"} mb-3`}>
                    {cat.icon}
                  </div>

                  {/* Name */}
                  <h3 className={`font-semibold text-foreground mb-1.5 group-hover:text-accent transition-colors ${cat.size === "large" ? "text-heading-lg" : "text-[0.95rem]"}`}>
                    {cat.name}
                  </h3>

                  {/* Description - only for large */}
                  {cat.size === "large" && (
                    <p className="text-body-sm !text-secondary mb-4 line-clamp-2">
                      {cat.description}
                    </p>
                  )}

                  {/* Meta */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="badge badge-neutral text-[0.7rem]">
                      {cat.programCount} programs
                    </span>
                    <span className="badge badge-neutral text-[0.7rem]">
                      {cat.avgDuration}
                    </span>
                    {cat.scholarshipAvailable && (
                      <span className="badge badge-success text-[0.7rem]">
                        <Award className="w-3 h-3" />
                        Scholarship
                      </span>
                    )}
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-5 right-5 w-7 h-7 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5 text-secondary" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
