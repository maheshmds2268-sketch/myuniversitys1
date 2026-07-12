export const navigation = {
  mainNav: [
    {
      label: "Programs",
      href: "/programs",
      children: [
        { label: "MBA", href: "/programs/mba", description: "12 programs from global universities" },
        { label: "Artificial Intelligence", href: "/programs/artificial-intelligence", description: "13 AI & GenAI programs" },
        { label: "Data Science", href: "/programs/data-science", description: "31 data science programs" },
        { label: "Machine Learning", href: "/programs/machine-learning", description: "4 advanced ML programs" },
        { label: "Doctorate", href: "/programs/doctorate", description: "DBA & Ph.D. programs" },
        { label: "Marketing", href: "/programs/marketing", description: "Digital marketing certifications" },
        { label: "Project Management", href: "/programs/project-management", description: "PMP & Agile programs" },
        { label: "Management", href: "/programs/management", description: "General management programs" },
        { label: "Study Abroad", href: "/programs/study-abroad", description: "Full-time campus programs" },
      ],
    },
    { label: "Universities", href: "/universities" },
    { label: "Countries", href: "/countries" },
    {
      label: "Resources",
      href: "#",
      children: [
        { label: "Scholarships", href: "/#scholarships", description: "Check scholarship eligibility" },
        { label: "Career Outcomes", href: "/#outcomes", description: "Salary & career data" },
        { label: "Success Stories", href: "/#success", description: "Alumni transformations" },
        { label: "FAQs", href: "/#faqs", description: "Common questions answered" },
      ],
    },
  ],
  ctaNav: [
    { label: "Explore Programs", href: "/programs", variant: "secondary" as const },
    { label: "Get Free Counseling", href: "#contact", variant: "primary" as const },
  ],
  footerNav: {
    programs: [
      { label: "MBA Programs", href: "/programs/mba" },
      { label: "AI Programs", href: "/programs/artificial-intelligence" },
      { label: "Data Science", href: "/programs/data-science" },
      { label: "Doctorate", href: "/programs/doctorate" },
      { label: "Study Abroad", href: "/programs/study-abroad" },
      { label: "All Programs", href: "/programs" },
    ],
    universities: [
      { label: "IIM Kozhikode", href: "/universities#iim-kozhikode" },
      { label: "IIIT Bangalore", href: "/universities#iiit-bangalore" },
      { label: "Golden Gate University", href: "/universities#golden-gate" },
      { label: "Liverpool Business School", href: "/universities#ljmu" },
      { label: "All Universities", href: "/universities" },
    ],
    countries: [
      { label: "Study in USA", href: "/countries#usa" },
      { label: "Study in UK", href: "/countries#uk" },
      { label: "Study in Canada", href: "/countries#canada" },
      { label: "Study in Germany", href: "/countries#germany" },
      { label: "All Countries", href: "/countries" },
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Contact", href: "#contact" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
  trustCompanies: [
    "Infosys", "TCS", "Amazon", "Deloitte", "Accenture", "Cognizant", "HCL", "Capgemini",
    "Wipro", "Google", "Microsoft", "IBM", "McKinsey", "EY", "PwC", "KPMG",
  ],
};
