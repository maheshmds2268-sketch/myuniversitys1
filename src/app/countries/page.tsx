import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, TrendingUp, Shield, Globe2, Briefcase, Award, ArrowUpRight } from "lucide-react";
import { countries } from "@/data/countries";

export const metadata: Metadata = {
  title: "Study Abroad — 14 Countries, Unlimited Possibilities",
  description:
    "Explore study abroad destinations across USA, UK, Canada, Germany, France, Australia, Switzerland, and Ireland. Visa support, scholarships, and PR pathways.",
};

export default function CountriesPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container-wide">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-[0.8rem] text-secondary mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium">Countries</span>
        </nav>

        {/* Hero */}
        <div className="mb-14">
          <span className="text-caption mb-3 block">Study Abroad Destinations</span>
          <h1 className="text-display-lg text-foreground mb-3">
            Your world, your classroom
          </h1>
          <p className="text-body-lg max-w-2xl">
            Study in 14 countries with visa support, scholarships up to 50%, and clear PR pathways.
            Every destination, handpicked for ambitious professionals.
          </p>
        </div>

        {/* Country Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {countries.map((country) => (
            <div
              key={country.id}
              id={country.slug}
              className="card-elevated p-6 sm:p-8 group scroll-mt-24"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{country.flag}</span>
                  <div>
                    <h2 className="text-heading-lg text-foreground">{country.name}</h2>
                    <span className="text-[0.8rem] text-secondary">{country.programCount} programs available</span>
                  </div>
                </div>
                <Link
                  href={`/programs/study-abroad`}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Description */}
              <p className="text-[0.875rem] text-secondary mb-6 leading-relaxed">{country.description}</p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3 rounded-xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-1.5 text-[0.7rem] text-secondary mb-0.5">
                    <TrendingUp className="w-3 h-3" />
                    Avg Salary
                  </div>
                  <div className="text-[0.9rem] font-semibold text-foreground">{country.avgSalary}</div>
                </div>
                <div className="p-3 rounded-xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-1.5 text-[0.7rem] text-secondary mb-0.5">
                    <Shield className="w-3 h-3" />
                    Visa Score
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[0.9rem] font-semibold text-foreground">{country.visaScore}/10</span>
                    <div className="flex gap-0.5">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-2.5 rounded-full ${i < country.visaScore ? "bg-accent" : "bg-foreground/[0.06]"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-1.5 text-[0.7rem] text-secondary mb-0.5">
                    <Globe2 className="w-3 h-3" />
                    PR Pathway
                  </div>
                  <div className="text-[0.85rem] font-semibold text-foreground">{country.prOpportunities}</div>
                </div>
                <div className="p-3 rounded-xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-1.5 text-[0.7rem] text-secondary mb-0.5">
                    <Briefcase className="w-3 h-3" />
                    Employment Index
                  </div>
                  <div className="text-[0.9rem] font-semibold text-foreground">{country.employmentIndex}/100</div>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-4">
                <h3 className="text-[0.8rem] font-semibold text-foreground mb-2">Key Highlights</h3>
                <ul className="grid grid-cols-2 gap-1.5">
                  {country.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 text-[0.8rem] text-secondary">
                      <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Scholarship */}
              <span className="badge badge-success">
                <Award className="w-3 h-3" />
                Scholarship: {country.scholarshipRate}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
