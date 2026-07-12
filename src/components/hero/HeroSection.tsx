"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { staggerContainer, staggerItem } from "@/lib/animations";

const floatingCapsules = [
  { label: "MBA", x: "8%", y: "18%", delay: 0, size: "lg", color: "#0F62FE" },
  { label: "AI & ML", x: "85%", y: "15%", delay: 0.3, size: "lg", color: "#8B5CF6" },
  { label: "Doctorate", x: "78%", y: "72%", delay: 0.6, size: "md", color: "#DC2626" },
  { label: "Study Abroad", x: "5%", y: "68%", delay: 0.9, size: "md", color: "#E11D48" },
  { label: "Data Science", x: "15%", y: "42%", delay: 1.2, size: "sm", color: "#06B6D4" },
  { label: "USA 🇺🇸", x: "88%", y: "42%", delay: 0.4, size: "sm", color: "#0EA5E9" },
  { label: "UK 🇬🇧", x: "72%", y: "88%", delay: 0.7, size: "sm", color: "#6366F1" },
  { label: "₹18-40 LPA", x: "92%", y: "58%", delay: 1.0, size: "xs", color: "#22C55E" },
  { label: "Certifications", x: "3%", y: "85%", delay: 1.3, size: "sm", color: "#F59E0B" },
  { label: "IIM", x: "25%", y: "78%", delay: 0.5, size: "xs", color: "#0F62FE" },
  { label: "Canada 🇨🇦", x: "68%", y: "22%", delay: 0.8, size: "xs", color: "#EF4444" },
  { label: "2.3X Growth", x: "20%", y: "25%", delay: 1.1, size: "xs", color: "#10B981" },
];

const stats = [
  { value: "120+", label: "Programs" },
  { value: "25+", label: "Universities" },
  { value: "14", label: "Countries" },
  { value: "10K+", label: "Students Placed" },
];

const trustLogos = [
  "Infosys", "TCS", "Amazon", "Deloitte", "Accenture",
  "Cognizant", "HCL", "Capgemini", "Wipro", "Google",
  "Microsoft", "IBM", "McKinsey", "EY", "PwC", "KPMG",
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const capsules = hero.querySelectorAll<HTMLElement>("[data-capsule]");
      capsules.forEach((capsule, i) => {
        const speed = 0.5 + (i % 3) * 0.3;
        const moveX = x * 25 * speed;
        const moveY = y * 20 * speed;
        capsule.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };

    hero.addEventListener("mousemove", handleMouseMove);
    return () => hero.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-8"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial gradient accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Capsules */}
      {floatingCapsules.map((capsule, i) => (
        <motion.div
          key={i}
          data-capsule
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + capsule.delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute hidden md:flex items-center pointer-events-none select-none"
          style={{ left: capsule.x, top: capsule.y, transition: "transform 0.3s ease-out" }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            className={`
              flex items-center gap-1.5 rounded-full backdrop-blur-sm border border-white/40
              ${capsule.size === "lg" ? "px-4 py-2 text-[0.8rem] font-semibold shadow-md" :
                capsule.size === "md" ? "px-3 py-1.5 text-[0.75rem] font-medium shadow-sm" :
                capsule.size === "sm" ? "px-2.5 py-1 text-[0.7rem] font-medium shadow-sm" :
                "px-2 py-0.5 text-[0.65rem] font-medium"
              }
            `}
            style={{
              background: `${capsule.color}10`,
              color: capsule.color,
              borderColor: `${capsule.color}25`,
            }}
          >
            {capsule.label}
          </motion.div>
        </motion.div>
      ))}

      {/* Orbital ring - decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] lg:w-[700px] lg:h-[700px] rounded-full border border-dashed border-foreground/[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] rounded-full border border-dashed border-foreground/[0.04] pointer-events-none" />

      {/* Main Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center container-wide max-w-4xl"
      >
        {/* Top Badge */}
        <motion.div variants={staggerItem} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/[0.06] text-accent text-[0.8rem] font-medium border border-accent/10">
            <Sparkles className="w-3.5 h-3.5" />
            India&apos;s Premium Admissions Marketplace
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={staggerItem}
          className="text-display-xl mb-6 text-foreground"
        >
          Build Your{" "}
          <span className="relative inline-block">
            Next Decade
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path
                d="M2 8C50 2 100 4 150 6C200 8 250 4 298 6"
                stroke="#0F62FE"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </span>
          <span className="text-secondary/40">.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={staggerItem}
          className="text-body-lg max-w-2xl mx-auto mb-10 !text-secondary"
        >
          From MBA to Global Doctorates, discover programs designed for ambitious professionals.
          Admissions assistance, scholarships, and career transformation — all in one place.
        </motion.p>

        {/* Stats */}
        <motion.div
          variants={staggerItem}
          className="flex items-center justify-center gap-6 sm:gap-10 mb-10"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-foreground tracking-[-0.02em]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-[0.8rem] text-secondary-light mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link href="/programs" className="btn-primary !px-8 !py-3.5 text-[0.9375rem]">
            Explore Programs
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="#contact" className="btn-secondary !px-8 !py-3.5 text-[0.9375rem]">
            Get Free Counseling
          </Link>
        </motion.div>
      </motion.div>

      {/* Trust Bar */}
      <div className="absolute bottom-0 left-0 right-0 pb-6 pt-10 bg-gradient-to-t from-background to-transparent">
        <div className="text-center mb-4">
          <span className="text-caption !text-secondary-light/60">
            Trusted by professionals from
          </span>
        </div>
        <div className="marquee-mask overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...trustLogos, ...trustLogos].map((logo, i) => (
              <span
                key={i}
                className="mx-6 sm:mx-8 text-[0.85rem] font-semibold text-foreground/20 hover:text-foreground/40 transition-colors cursor-default select-none"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
