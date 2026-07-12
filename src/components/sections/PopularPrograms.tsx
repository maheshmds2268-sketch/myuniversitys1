"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Award, GraduationCap } from "lucide-react";
import { getPopularPrograms } from "@/data/programs";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function PopularPrograms() {
  const popular = getPopularPrograms().slice(0, 8);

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
            <span className="text-caption mb-3 block">Trending Now</span>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="text-display-md text-foreground">
                Most popular programs
              </h2>
              <Link
                href="/programs"
                className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-accent hover:underline underline-offset-4"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Horizontal Scroll Container */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory scroll-smooth scrollbar-hide">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex gap-4 sm:gap-5 w-max"
          >
            {popular.map((program) => (
              <motion.div
                key={program.id}
                variants={staggerItem}
                className="w-[300px] sm:w-[340px] shrink-0 snap-start"
              >
                <Link
                  href={`/programs/${program.categorySlug}/${program.slug}`}
                  className="group block h-full card-base accent-stripe p-5 sm:p-6"
                >
                  {/* Top row - Institution */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-foreground/[0.04] flex items-center justify-center text-[0.65rem] font-bold text-secondary shrink-0 border border-border">
                      {program.institution.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[0.75rem] text-secondary-light truncate">
                        {program.institution}
                      </div>
                    </div>
                  </div>

                  {/* Program Name */}
                  <h3 className="text-[0.95rem] font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors leading-snug">
                    {program.name}
                  </h3>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-[0.8rem] text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {program.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {program.country}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {program.credential}
                    </span>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    <span className="badge badge-neutral">{program.mode}</span>
                    {program.scholarship && (
                      <span className="badge badge-success">
                        <Award className="w-3 h-3" />
                        {program.scholarshipPercent || "Scholarship"}
                      </span>
                    )}
                  </div>

                  {/* Bottom CTA */}
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-[0.8rem] font-medium text-accent group-hover:underline underline-offset-2">
                      Learn More
                    </span>
                    <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
