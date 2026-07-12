export interface University {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  country: string;
  countryCode: string;
  type: "Indian" | "International";
  programCount: number;
  ranking?: string;
  description: string;
}

export const universities: University[] = [
  { id: "uni-1", slug: "iiit-bangalore", name: "International Institute of Information Technology Bangalore", shortName: "IIIT Bangalore", country: "India", countryCode: "IN", type: "Indian", programCount: 8, ranking: "Top CS Institute", description: "Premier institute for Information Technology and AI research" },
  { id: "uni-2", slug: "iim-kozhikode", name: "Indian Institute of Management Kozhikode", shortName: "IIM Kozhikode", country: "India", countryCode: "IN", type: "Indian", programCount: 5, ranking: "Top 10 India", description: "One of India's premier management institutes with global accreditation" },
  { id: "uni-3", slug: "iim-bangalore", name: "Indian Institute of Management Bangalore", shortName: "IIM Bangalore", country: "India", countryCode: "IN", type: "Indian", programCount: 4, ranking: "Top 3 India", description: "India's leading business school with world-class faculty and research" },
  { id: "uni-4", slug: "iim-udaipur", name: "Indian Institute of Management Udaipur", shortName: "IIM Udaipur", country: "India", countryCode: "IN", type: "Indian", programCount: 3, ranking: "Top 15 India", description: "New-generation IIM focused on innovation and global impact" },
  { id: "uni-5", slug: "iit-kharagpur", name: "Indian Institute of Technology Kharagpur", shortName: "IIT Kharagpur", country: "India", countryCode: "IN", type: "Indian", programCount: 4, ranking: "Top 5 India", description: "India's oldest IIT with cutting-edge technology programs" },
  { id: "uni-6", slug: "golden-gate-university", name: "Golden Gate University", shortName: "Golden Gate University", country: "United States", countryCode: "US", type: "International", programCount: 4, ranking: "WSCUC Accredited", description: "San Francisco-based university with strong MBA and DBA programs" },
  { id: "uni-7", slug: "edgewood-university", name: "Edgewood University", shortName: "Edgewood University", country: "United States", countryCode: "US", type: "International", programCount: 2, description: "Flexible US MBA programs with strong career support" },
  { id: "uni-8", slug: "liverpool-business-school", name: "Liverpool John Moores University", shortName: "LJMU", country: "United Kingdom", countryCode: "GB", type: "International", programCount: 3, ranking: "Top 5% Globally", description: "Historic UK university with world-renowned business school" },
  { id: "uni-9", slug: "paris-school-of-business", name: "Paris School of Business", shortName: "PSB Paris", country: "France", countryCode: "FR", type: "International", programCount: 2, ranking: "AACSB Candidate", description: "Prestigious French business school in the heart of Paris" },
  { id: "uni-10", slug: "swiss-school-of-business", name: "Swiss School of Business & Management", shortName: "SSBM Geneva", country: "Switzerland", countryCode: "CH", type: "International", programCount: 3, ranking: "ACBSP Accredited", description: "Swiss business school known for innovation and international focus" },
  { id: "uni-11", slug: "touro-university", name: "Touro University", shortName: "Touro University", country: "United States", countryCode: "US", type: "International", programCount: 2, description: "New York-based university with strong alumni network" },
  { id: "uni-12", slug: "utica-university", name: "Utica University", shortName: "Utica University", country: "United States", countryCode: "US", type: "International", programCount: 2, ranking: "AACSB Accredited", description: "US university known for cybersecurity and data analytics" },
  { id: "uni-13", slug: "ism-germany", name: "International School of Management", shortName: "ISM Germany", country: "Germany", countryCode: "DE", type: "International", programCount: 2, description: "Top German business school with European industry connections" },
  { id: "uni-14", slug: "op-jindal-university", name: "O.P. Jindal Global University", shortName: "JGU", country: "India", countryCode: "IN", type: "Indian", programCount: 3, ranking: "NAAC A++ | QS Ranked", description: "India's leading multidisciplinary private university" },
  { id: "uni-15", slug: "northeastern-university", name: "Northeastern University", shortName: "Northeastern", country: "United States", countryCode: "US", type: "International", programCount: 3, ranking: "Top 50 US", description: "Experiential learning pioneer with strong co-op program" },
  { id: "uni-16", slug: "university-of-waterloo", name: "University of Waterloo", shortName: "Waterloo", country: "Canada", countryCode: "CA", type: "International", programCount: 2, ranking: "Top 3 Canada", description: "Canada's leading university for innovation and technology" },
  { id: "uni-17", slug: "rushford-business-school", name: "Rushford Business School", shortName: "Rushford", country: "Switzerland", countryCode: "CH", type: "International", programCount: 3, description: "Affordable European business education with global recognition" },
  { id: "uni-18", slug: "esgci-paris", name: "ESGCI Paris", shortName: "ESGCI Paris", country: "France", countryCode: "FR", type: "International", programCount: 2, description: "French grande école with focus on international commerce" },
  { id: "uni-19", slug: "mica-ahmedabad", name: "MICA Ahmedabad", shortName: "MICA", country: "India", countryCode: "IN", type: "Indian", programCount: 3, ranking: "Top Marketing School", description: "India's premier strategic marketing and communication institute" },
];
