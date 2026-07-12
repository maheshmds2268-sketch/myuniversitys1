import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, MapPin, GraduationCap, ArrowUpRight, Award } from "lucide-react";
import { universities } from "@/data/universities";

export const metadata: Metadata = {
  title: "Partner Universities — 25+ Global Universities",
  description:
    "Explore our partner universities including IIM Kozhikode, IIIT Bangalore, Golden Gate University, Liverpool Business School, and more.",
};

export default function UniversitiesPage() {
  const indianUnis = universities.filter((u) => u.type === "Indian");
  const internationalUnis = universities.filter((u) => u.type === "International");

  return (
    <div className="pt-24 pb-20">
      <div className="container-wide">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-[0.8rem] text-secondary mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium">Universities</span>
        </nav>

        {/* Hero */}
        <div className="mb-14">
          <span className="text-caption mb-3 block">Our University Partners</span>
          <h1 className="text-display-lg text-foreground mb-3">
            World-class universities, handpicked
          </h1>
          <p className="text-body-lg max-w-2xl">
            We partner with 25+ globally accredited universities across India, USA, UK, Canada,
            Germany, France, Switzerland, and more.
          </p>
        </div>

        {/* Indian Universities */}
        <div className="mb-16">
          <h2 className="text-heading-lg text-foreground mb-6 flex items-center gap-2">
            <span className="text-xl">🇮🇳</span>
            Indian Universities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {indianUnis.map((uni) => (
              <div
                key={uni.id}
                id={uni.slug}
                className="card-base p-6 group hover:shadow-md scroll-mt-24"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-foreground/[0.04] flex items-center justify-center text-[0.7rem] font-bold text-secondary border border-border">
                    {uni.shortName.slice(0, 3).toUpperCase()}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-[0.95rem] font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {uni.name}
                </h3>
                <p className="text-[0.8rem] text-secondary mb-3 line-clamp-2">{uni.description}</p>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8rem] text-secondary mb-3">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {uni.country}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> {uni.programCount} programs
                  </span>
                </div>

                {uni.ranking && (
                  <span className="badge badge-accent">
                    <Award className="w-3 h-3" />
                    {uni.ranking}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* International Universities */}
        <div>
          <h2 className="text-heading-lg text-foreground mb-6 flex items-center gap-2">
            <span className="text-xl">🌍</span>
            International Universities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {internationalUnis.map((uni) => (
              <div
                key={uni.id}
                id={uni.slug}
                className="card-base p-6 group hover:shadow-md scroll-mt-24"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-foreground/[0.04] flex items-center justify-center text-[0.7rem] font-bold text-secondary border border-border">
                    {uni.shortName.slice(0, 3).toUpperCase()}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-[0.95rem] font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {uni.name}
                </h3>
                <p className="text-[0.8rem] text-secondary mb-3 line-clamp-2">{uni.description}</p>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8rem] text-secondary mb-3">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {uni.country}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> {uni.programCount} programs
                  </span>
                </div>

                {uni.ranking && (
                  <span className="badge badge-accent">
                    <Award className="w-3 h-3" />
                    {uni.ranking}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
