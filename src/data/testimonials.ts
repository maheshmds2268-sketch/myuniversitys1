export interface Testimonial {
  id: string;
  name: string;
  role: string;
  previousRole: string;
  company: string;
  previousCompany: string;
  university: string;
  program: string;
  country: string;
  salaryGrowth: string;
  quote: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-1", name: "Rahul Sharma", role: "Product Manager", previousRole: "Software Engineer",
    company: "Google London", previousCompany: "Infosys",
    university: "Liverpool Business School", program: "MBA",
    country: "United Kingdom", salaryGrowth: "2.3X",
    quote: "The MBA from Liverpool completely transformed my career trajectory. From a developer in Bangalore to a PM in London — Myuniversitys made it seamless.",
  },
  {
    id: "t-2", name: "Priya Menon", role: "AI Strategy Lead", previousRole: "Data Analyst",
    company: "Microsoft", previousCompany: "TCS",
    university: "IIIT Bangalore", program: "M.S. in AI & ML",
    country: "India", salaryGrowth: "2.8X",
    quote: "The AI program from IIIT Bangalore gave me the technical depth I needed. Within a year of graduating, I was leading AI strategy at Microsoft India.",
  },
  {
    id: "t-3", name: "Amit Patel", role: "VP Engineering", previousRole: "Senior Developer",
    company: "Amazon", previousCompany: "Cognizant",
    university: "Golden Gate University", program: "MBA + DBA",
    country: "United States", salaryGrowth: "3.1X",
    quote: "The GGU MBA+DBA combo was the best investment of my career. The US accreditation opened doors I never knew existed. Now leading a 200+ engineering team.",
  },
  {
    id: "t-4", name: "Sneha Krishnan", role: "Marketing Director", previousRole: "Marketing Executive",
    company: "Unilever", previousCompany: "Accenture",
    university: "Paris School of Business", program: "MBA",
    country: "France", salaryGrowth: "2.5X",
    quote: "Studying at PSB Paris gave me a European perspective on business. The luxury brand management specialization was game-changing for my career in FMCG.",
  },
  {
    id: "t-5", name: "Vikram Singh", role: "Data Science Director", previousRole: "Business Analyst",
    company: "Deloitte", previousCompany: "HCL",
    university: "IIM Kozhikode", program: "PG in Data Science",
    country: "India", salaryGrowth: "2.1X",
    quote: "The IIM Kozhikode brand plus data science skills — it's a powerful combination. I went from analyst to director in under 3 years.",
  },
  {
    id: "t-6", name: "Ananya Reddy", role: "Consultant", previousRole: "Operations Manager",
    company: "McKinsey Toronto", previousCompany: "Capgemini",
    university: "University of Waterloo", program: "Master's in Management",
    country: "Canada", salaryGrowth: "2.7X",
    quote: "Myuniversitys helped me with everything — from university selection to visa. Now I have my PR in Canada and work at a top consulting firm. Life-changing.",
  },
];
