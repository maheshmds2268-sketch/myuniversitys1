import type { Metadata } from "next";
import ProgramDirectory from "./ProgramDirectory";

export const metadata: Metadata = {
  title: "Programs — 120+ Programs from 25+ Universities",
  description:
    "Browse MBA, AI, Data Science, Doctorate, Marketing & Study Abroad programs from top global universities. Filter by country, duration, credential, and scholarship availability.",
};

export default function ProgramsPage() {
  return <ProgramDirectory />;
}
