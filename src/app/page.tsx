import HeroSection from "@/components/hero/HeroSection";
import PartnerUniversities from "@/components/sections/PartnerUniversities";
import ProgramCategories from "@/components/sections/ProgramCategories";
import PopularPrograms from "@/components/sections/PopularPrograms";
import CareerOutcomes from "@/components/sections/CareerOutcomes";
import CountryExperience from "@/components/sections/CountryExperience";
import ScholarshipSection from "@/components/sections/ScholarshipSection";
import SuccessStories from "@/components/sections/SuccessStories";
import AdmissionProcess from "@/components/sections/AdmissionProcess";
import FAQSection from "@/components/sections/FAQSection";
import LeadCapture from "@/components/sections/LeadCapture";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnerUniversities />
      <ProgramCategories />
      <PopularPrograms />
      <CareerOutcomes />
      <CountryExperience />
      <ScholarshipSection />
      <SuccessStories />
      <AdmissionProcess />
      <FAQSection />
      <LeadCapture />
    </>
  );
}
