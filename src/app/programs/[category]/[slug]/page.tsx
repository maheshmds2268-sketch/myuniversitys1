import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight, Clock, MapPin, GraduationCap, Award, Briefcase,
  TrendingUp, Calendar, Monitor, ArrowRight,
} from "lucide-react";
import { programs } from "@/data/programs";
import { categories } from "@/data/categories";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/seo";

export function generateStaticParams() {
  return programs.map((p) => ({
    category: p.categorySlug,
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return { title: "Program Not Found" };

  return {
    title: `${program.name} — ${program.institution}`,
    description: program.description,
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  const cat = categories.find((c) => c.slug === categorySlug);

  if (!program) {
    return (
      <div className="pt-32 pb-20 text-center container-wide">
        <h1 className="text-display-md text-foreground mb-4">Program not found</h1>
        <Link href="/programs" className="btn-primary">Browse All Programs</Link>
      </div>
    );
  }

  const relatedPrograms = programs
    .filter((p) => p.categorySlug === categorySlug && p.id !== program.id)
    .slice(0, 3);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Programs", url: "/programs" },
    { name: cat?.name || program.category, url: `/programs/${categorySlug}` },
    { name: program.name, url: `/programs/${categorySlug}/${slug}` },
  ];

  const courseSchema = generateCourseSchema({
    name: program.name,
    description: program.description,
    provider: program.institution,
    duration: program.duration,
    mode: program.mode,
    url: `/programs/${categorySlug}/${slug}`,
  });

  return (
    <div className="pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbs)) }}
      />

      <div className="container-wide">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-[0.8rem] text-secondary mb-8 flex-wrap">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/programs" className="hover:text-foreground transition-colors">Programs</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/programs/${categorySlug}`} className="hover:text-foreground transition-colors">
            {cat?.name || program.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium line-clamp-1">{program.name}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-foreground/[0.04] flex items-center justify-center text-[0.7rem] font-bold text-secondary border border-border">
                  {program.institution.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-[0.85rem] font-medium text-secondary">
                    {program.institution}
                  </div>
                  {program.ranking && (
                    <div className="text-[0.75rem] text-accent">{program.ranking}</div>
                  )}
                </div>
              </div>

              <h1 className="text-display-md text-foreground mb-4">{program.name}</h1>
              <p className="text-body-lg">{program.description}</p>

              <div className="flex flex-wrap gap-2 mt-5">
                <span className="badge badge-neutral">{program.mode}</span>
                <span className="badge badge-neutral">{program.credential}</span>
                {program.scholarship && (
                  <span className="badge badge-success">
                    <Award className="w-3 h-3" />
                    {program.scholarshipPercent || "Scholarship Available"}
                  </span>
                )}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              {[
                { icon: Clock, label: "Duration", value: program.duration },
                { icon: MapPin, label: "Country", value: program.country },
                { icon: GraduationCap, label: "Credential", value: program.credential },
                { icon: Monitor, label: "Mode", value: program.mode },
                { icon: Briefcase, label: "Career Outcome", value: program.careerOutcome },
                { icon: TrendingUp, label: "Salary Range", value: program.salary || "Competitive" },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-xl border border-border bg-card">
                  <div className="flex items-center gap-1.5 text-[0.75rem] text-secondary mb-1">
                    <item.icon className="w-3.5 h-3.5" />
                    {item.label}
                  </div>
                  <div className="text-[0.9rem] font-semibold text-foreground">{item.value}</div>
                </div>
              ))}
            </div>

            {/* Deadline */}
            {program.deadline && (
              <div className="p-5 rounded-xl border border-accent/10 bg-accent/[0.03] mb-10 flex items-center gap-3">
                <Calendar className="w-5 h-5 text-accent" />
                <div>
                  <div className="text-[0.8rem] text-accent font-medium">Application Deadline</div>
                  <div className="text-[0.9rem] font-semibold text-foreground">{program.deadline}</div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* CTA Card */}
            <div className="card-elevated p-6 sm:p-7 mb-6 sticky top-24">
              <h3 className="text-heading-md text-foreground mb-2">Interested in this program?</h3>
              <p className="text-body-sm mb-5">
                Get personalized counseling, scholarship info, and application guidance.
              </p>

              <Link
                href="#contact"
                className="btn-accent w-full justify-center mb-3"
              >
                Get Free Counseling
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#contact"
                className="btn-secondary w-full justify-center"
              >
                Download Brochure
              </Link>

              <p className="text-[0.7rem] text-secondary-light text-center mt-3">
                No spam. Free consultation, zero obligations.
              </p>
            </div>

            {/* Related Programs */}
            {relatedPrograms.length > 0 && (
              <div>
                <h3 className="text-heading-md text-foreground mb-4">Related Programs</h3>
                <div className="space-y-3">
                  {relatedPrograms.map((rp) => (
                    <Link
                      key={rp.id}
                      href={`/programs/${rp.categorySlug}/${rp.slug}`}
                      className="block p-4 rounded-xl border border-border hover:border-border-strong hover:shadow-sm transition-all group"
                    >
                      <h4 className="text-[0.85rem] font-medium text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-1">
                        {rp.name}
                      </h4>
                      <div className="flex items-center gap-3 text-[0.75rem] text-secondary">
                        <span>{rp.duration}</span>
                        <span>•</span>
                        <span>{rp.country}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
