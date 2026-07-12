export interface Country {
  id: string;
  slug: string;
  name: string;
  code: string;
  flag: string;
  avgSalary: string;
  visaScore: number;
  prOpportunities: string;
  employmentIndex: number;
  scholarshipRate: string;
  programCount: number;
  highlights: string[];
  description: string;
}

export const countries: Country[] = [
  {
    id: "c-1", slug: "usa", name: "United States", code: "US", flag: "🇺🇸",
    avgSalary: "$85,000/yr", visaScore: 7, prOpportunities: "OPT + H1B Path",
    employmentIndex: 92, scholarshipRate: "Up to 50%", programCount: 18,
    highlights: ["3-year OPT for STEM", "Highest salary potential", "Global brand recognition", "Silicon Valley access"],
    description: "The world's top destination for MBA and tech education with unmatched career opportunities and innovation ecosystem.",
  },
  {
    id: "c-2", slug: "uk", name: "United Kingdom", code: "GB", flag: "🇬🇧",
    avgSalary: "£45,000/yr", visaScore: 8, prOpportunities: "Graduate Route Visa",
    employmentIndex: 88, scholarshipRate: "Up to 40%", programCount: 12,
    highlights: ["2-year Graduate Route Visa", "1-year Master's programs", "World-class universities", "Global finance hub"],
    description: "Prestigious education with shorter program durations, rich cultural experience, and strong post-study work opportunities.",
  },
  {
    id: "c-3", slug: "canada", name: "Canada", code: "CA", flag: "🇨🇦",
    avgSalary: "CAD 72,000/yr", visaScore: 9, prOpportunities: "PGWP + Express Entry",
    employmentIndex: 90, scholarshipRate: "Up to 35%", programCount: 10,
    highlights: ["3-year PGWP", "Clear PR pathway", "Multicultural environment", "Affordable education"],
    description: "The most immigrant-friendly country with clear pathways from study to permanent residency and citizenship.",
  },
  {
    id: "c-4", slug: "germany", name: "Germany", code: "DE", flag: "🇩🇪",
    avgSalary: "€55,000/yr", visaScore: 8, prOpportunities: "18-month Job Seeker Visa",
    employmentIndex: 91, scholarshipRate: "Tuition Free + Stipend", programCount: 8,
    highlights: ["Near-zero tuition fees", "Engineering excellence", "EU work access", "Strong economy"],
    description: "Europe's economic powerhouse offering virtually free education at world-class technical universities.",
  },
  {
    id: "c-5", slug: "france", name: "France", code: "FR", flag: "🇫🇷",
    avgSalary: "€48,000/yr", visaScore: 7, prOpportunities: "Talent Passport Visa",
    employmentIndex: 85, scholarshipRate: "Up to 35%", programCount: 6,
    highlights: ["Grande École tradition", "Luxury & fashion industry", "EU mobility", "Cultural richness"],
    description: "Home to prestigious business schools and a vibrant startup ecosystem in the heart of Europe.",
  },
  {
    id: "c-6", slug: "australia", name: "Australia", code: "AU", flag: "🇦🇺",
    avgSalary: "AUD 80,000/yr", visaScore: 8, prOpportunities: "485 Graduate Visa + PR",
    employmentIndex: 89, scholarshipRate: "Up to 30%", programCount: 8,
    highlights: ["Post-study work visa", "High quality of life", "Strong PR pathways", "Research excellence"],
    description: "World-class education with excellent post-study work rights and one of the highest standards of living globally.",
  },
  {
    id: "c-7", slug: "switzerland", name: "Switzerland", code: "CH", flag: "🇨🇭",
    avgSalary: "CHF 95,000/yr", visaScore: 6, prOpportunities: "Limited but Premium",
    employmentIndex: 87, scholarshipRate: "Up to 30%", programCount: 5,
    highlights: ["Highest salaries globally", "Banking & finance hub", "Innovation index #1", "Multilingual environment"],
    description: "The world's most innovative country with premium education and the highest earning potential for graduates.",
  },
  {
    id: "c-8", slug: "ireland", name: "Ireland", code: "IE", flag: "🇮🇪",
    avgSalary: "€50,000/yr", visaScore: 8, prOpportunities: "Stay Back Option + EU Access",
    employmentIndex: 88, scholarshipRate: "Up to 25%", programCount: 5,
    highlights: ["Tech industry hub", "English-speaking EU country", "2-year stay back visa", "Google/Meta/Apple HQs"],
    description: "Europe's tech capital with global headquarters of major tech companies and excellent post-study opportunities.",
  },
];

export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}
