import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, GraduationCap, Award, ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import { programs } from "@/data/programs";
import { generateBreadcrumbSchema } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const cat = categories.find((c) => c.slug === categorySlug);
  if (!cat) return { title: "Programs" };

  return {
    title: `${cat.name} Programs — ${cat.programCount} Programs Available`,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const cat = categories.find((c) => c.slug === categorySlug);
  const categoryPrograms = programs.filter((p) => p.categorySlug === categorySlug);

  if (!cat) {
    return (
      <div className="pt-32 pb-20 text-center container-wide">
        <h1 className="text-display-md text-foreground mb-4">Category not found</h1>
        <Link href="/programs" className="btn-primary">Browse All Programs</Link>
      </div>
    );
  }

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Programs", url: "/programs" },
    { name: cat.name, url: `/programs/${cat.slug}` },
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbs)),
        }}
      />

      <div className="container-wide">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-[0.8rem] text-secondary mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/programs" className="hover:text-foreground transition-colors">Programs</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium">{cat.name}</span>
        </nav>

        {/* Hero */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{cat.icon}</span>
            <span className="text-caption">{cat.programCount} Programs</span>
          </div>
          <h1 className="text-display-lg text-foreground mb-3">{cat.name} Programs</h1>
          <p className="text-body-lg max-w-2xl">{cat.description}</p>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="badge badge-neutral">{cat.avgDuration} avg duration</span>
            <span className="badge badge-neutral">{cat.partnerCount} partner institutions</span>
            {cat.scholarshipAvailable && (
              <span className="badge badge-success">
                <Award className="w-3 h-3" />
                Scholarships Available
              </span>
            )}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {categoryPrograms.map((program) => (
            <Link
              key={program.id}
              href={`/programs/${program.categorySlug}/${program.slug}`}
              className="group block h-full card-base accent-stripe p-5 sm:p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-foreground/[0.04] flex items-center justify-center text-[0.65rem] font-bold text-secondary shrink-0 border border-border">
                  {program.institution.slice(0, 2).toUpperCase()}
                </div>
                <div className="text-[0.75rem] text-secondary-light truncate">{program.institution}</div>
              </div>

              <h3 className="text-[0.95rem] font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors leading-snug">
                {program.name}
              </h3>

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

              <div className="flex flex-wrap gap-2">
                <span className="badge badge-neutral">{program.mode}</span>
                {program.scholarship && (
                  <span className="badge badge-success">
                    <Award className="w-3 h-3" />
                    {program.scholarshipPercent || "Scholarship"}
                  </span>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <span className="text-[0.8rem] font-medium text-accent group-hover:underline underline-offset-2">
                  View Details
                </span>
                <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>

        {categoryPrograms.length === 0 && (
          <div className="text-center py-16">
            <p className="text-heading-md text-foreground mb-2">No programs yet</p>
            <p className="text-body mb-4">Programs for this category will be added soon.</p>
            <Link href="/programs" className="btn-primary">Browse All Programs</Link>
          </div>
        )}
      </div>
    </div>
  );
}
