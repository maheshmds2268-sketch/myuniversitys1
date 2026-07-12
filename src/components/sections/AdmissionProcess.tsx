"use client";

import { motion } from "framer-motion";
import { Search, MessageSquare, FileText, ClipboardCheck, Send, UserCheck, Award, CheckCircle2 } from "lucide-react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const steps = [
  { icon: Search, title: "Discover Program", description: "Explore 120+ programs across 14 countries", number: "01" },
  { icon: MessageSquare, title: "Free Counseling", description: "Speak with expert counselors about your goals", number: "02" },
  { icon: ClipboardCheck, title: "Shortlisting", description: "Get personalized program recommendations", number: "03" },
  { icon: FileText, title: "Documentation", description: "We guide you through every document", number: "04" },
  { icon: Send, title: "Application", description: "Submit applications with our support", number: "05" },
  { icon: UserCheck, title: "Interview Prep", description: "Mock interviews and preparation sessions", number: "06" },
  { icon: Award, title: "Offer Letter", description: "Receive your admission offer", number: "07" },
  { icon: CheckCircle2, title: "Enrollment", description: "Complete enrollment and start learning", number: "08" },
];

export default function AdmissionProcess() {
  return (
    <section className="section-padding bg-foreground/[0.02]">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="text-center mb-14">
            <span className="text-caption mb-3 block">How It Works</span>
            <h2 className="text-display-md text-foreground mb-3">
              From discovery to enrollment
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto">
              A seamless 8-step process designed to make your admission journey effortless.
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            variants={staggerContainer}
            className="max-w-2xl mx-auto relative"
          >
            {/* Vertical line */}
            <div className="absolute left-[23px] top-0 bottom-0 w-px bg-border hidden sm:block" />

            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="relative flex gap-5 sm:gap-6 mb-6 last:mb-0"
              >
                {/* Step indicator */}
                <div className="relative z-10 shrink-0">
                  <div className="w-[48px] h-[48px] rounded-2xl bg-card border border-border shadow-sm flex items-center justify-center group-hover:border-accent transition-colors">
                    <step.icon className="w-5 h-5 text-accent" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-6 sm:pb-8 pt-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[0.7rem] font-bold text-accent/40">{step.number}</span>
                    <h3 className="text-[0.95rem] font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-[0.85rem] text-secondary">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
