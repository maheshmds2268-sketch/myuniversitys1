"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Search, Filter, ArrowRight, Clock, MapPin, GraduationCap, Award, X,
} from "lucide-react";
import { programs } from "@/data/programs";
import { categories } from "@/data/categories";
import { staggerContainer, staggerItem, fadeInUp, viewportOnce } from "@/lib/animations";

export default function ProgramDirectory() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    country: "",
    mode: "",
    credential: "",
    scholarship: false,
  });
  const [showFilters, setShowFilters] = useState(false);

  const uniqueCountries = useMemo(() => [...new Set(programs.map((p) => p.country))].sort(), []);
  const uniqueModes = useMemo(() => [...new Set(programs.map((p) => p.mode))].sort(), []);
  const uniqueCredentials = useMemo(() => [...new Set(programs.map((p) => p.credential))].sort(), []);

  const filtered = useMemo(() => {
    return programs.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.institution.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !filters.category || p.categorySlug === filters.category;
      const matchesCountry = !filters.country || p.country === filters.country;
      const matchesMode = !filters.mode || p.mode === filters.mode;
      const matchesCredential = !filters.credential || p.credential === filters.credential;
      const matchesScholarship = !filters.scholarship || p.scholarship;
      return matchesSearch && matchesCategory && matchesCountry && matchesMode && matchesCredential && matchesScholarship;
    });
  }, [search, filters]);

  const activeFilterCount = Object.values(filters).filter((v) => Boolean(v)).length;

  const clearFilters = () => {
    setFilters({ category: "", country: "", mode: "", credential: "", scholarship: false });
    setSearch("");
  };

  return (
    <div className="pt-24 pb-20">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <span className="text-caption mb-3 block">Program Directory</span>
          <h1 className="text-display-lg text-foreground mb-3">
            Find your perfect program
          </h1>
          <p className="text-body-lg max-w-2xl">
            Browse 120+ programs from 25+ universities across 14 countries.
            Use filters to find exactly what you need.
          </p>
        </motion.div>

        {/* Search + Filter Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-secondary-light" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search programs, universities, or topics..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-[0.9rem] text-foreground placeholder:text-secondary-light focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border bg-card text-[0.875rem] font-medium text-foreground hover:bg-foreground/[0.02] transition-colors shrink-0"
          >
            <Filter className="w-4 h-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-accent text-white text-[0.7rem] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </motion.div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mb-8 p-5 rounded-xl border border-border bg-card"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-[0.75rem] font-medium text-secondary mb-1.5">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-[0.85rem] focus:outline-none focus:border-accent"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[0.75rem] font-medium text-secondary mb-1.5">Country</label>
                <select
                  value={filters.country}
                  onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-[0.85rem] focus:outline-none focus:border-accent"
                >
                  <option value="">All Countries</option>
                  {uniqueCountries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[0.75rem] font-medium text-secondary mb-1.5">Mode</label>
                <select
                  value={filters.mode}
                  onChange={(e) => setFilters({ ...filters, mode: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-[0.85rem] focus:outline-none focus:border-accent"
                >
                  <option value="">All Modes</option>
                  {uniqueModes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[0.75rem] font-medium text-secondary mb-1.5">Credential</label>
                <select
                  value={filters.credential}
                  onChange={(e) => setFilters({ ...filters, credential: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-[0.85rem] focus:outline-none focus:border-accent"
                >
                  <option value="">All Credentials</option>
                  {uniqueCredentials.map((cr) => (
                    <option key={cr} value={cr}>{cr}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.scholarship}
                    onChange={(e) => setFilters({ ...filters, scholarship: e.target.checked })}
                    className="w-4 h-4 rounded border-border accent-accent"
                  />
                  <span className="text-[0.85rem] text-foreground">Scholarship Only</span>
                </label>
              </div>
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="mt-3 inline-flex items-center gap-1.5 text-[0.8rem] text-accent hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {/* Results Count */}
        <div className="mb-6 text-[0.85rem] text-secondary">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> programs
        </div>

        {/* Program Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {filtered.map((program) => (
            <motion.div key={program.id} variants={staggerItem}>
              <Link
                href={`/programs/${program.categorySlug}/${program.slug}`}
                className="group block h-full card-base accent-stripe p-5 sm:p-6"
              >
                {/* Institution */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-foreground/[0.04] flex items-center justify-center text-[0.65rem] font-bold text-secondary shrink-0 border border-border">
                    {program.institution.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[0.75rem] text-secondary-light truncate">{program.institution}</div>
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-[0.95rem] font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors leading-snug">
                  {program.name}
                </h3>

                {/* Meta */}
                <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-[0.8rem] text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {program.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {program.country}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> {program.credential}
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

                {/* CTA */}
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-[0.8rem] font-medium text-accent group-hover:underline underline-offset-2">
                    View Details
                  </span>
                  <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-heading-md text-foreground mb-2">No programs found</p>
            <p className="text-body">Try adjusting your filters or search terms.</p>
            <button onClick={clearFilters} className="btn-secondary mt-4">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
