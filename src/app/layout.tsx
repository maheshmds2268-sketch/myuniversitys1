import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { generateOrganizationSchema } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://myuniversitys.com"),
  title: {
    default: "Myuniversitys — India's Premium Admissions Marketplace",
    template: "%s | Myuniversitys",
  },
  description:
    "India's most premium admissions marketplace. MBA, AI, Data Science, Doctorates & Study Abroad programs from 25+ global universities across 14 countries. Scholarships up to 50%.",
  keywords: [
    "MBA abroad", "executive MBA India", "MBA Germany", "MBA USA",
    "online MBA", "DBA programs", "AI certification", "data science certification",
    "study abroad programs", "executive education", "generative AI courses",
    "doctorate programs", "AI courses India", "leadership programs",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Myuniversitys",
    title: "Myuniversitys — India's Premium Admissions Marketplace",
    description: "120+ programs from 25+ universities across 14 countries. MBA, AI, Data Science & Study Abroad with scholarships up to 50%.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Myuniversitys — India's Premium Admissions Marketplace",
    description: "120+ programs from 25+ universities across 14 countries.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
