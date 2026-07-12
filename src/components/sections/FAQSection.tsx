"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const faqCategories = [
  { key: "all", label: "All" },
  { key: "general", label: "General" },
  { key: "mba", label: "MBA" },
  { key: "study-abroad", label: "Study Abroad" },
  { key: "scholarships", label: "Scholarships" },
  { key: "admissions", label: "Admissions" },
];

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const filtered = activeCategory === "all" ? faqs : faqs.filter(f => f.category === activeCategory);

  return (
    <section id="faqs" className="section-padding">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="text-center mb-10">
            <span className="text-caption mb-3 block">FAQs</span>
            <h2 className="text-display-md text-foreground mb-3">
              Frequently asked questions
            </h2>
            <p className="text-body max-w-lg mx-auto">
              Everything you need to know about our programs and admissions process.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <motion.div variants={staggerItem} className="flex flex-wrap justify-center gap-2 mb-10">
            {faqCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => { setActiveCategory(cat.key); setOpenId(null); }}
                className={`px-4 py-2 rounded-full text-[0.8rem] font-medium transition-all ${
                  activeCategory === cat.key
                    ? "bg-foreground text-background"
                    : "bg-foreground/[0.04] text-secondary hover:bg-foreground/[0.08]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div variants={staggerItem} className="max-w-2xl mx-auto">
            {filtered.map((faq) => (
              <div key={faq.id} className="border-b border-border">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="text-[0.95rem] font-medium text-foreground pr-4 group-hover:text-accent transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4.5 h-4.5 text-secondary shrink-0 transition-transform duration-200 ${
                      openId === faq.id ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-[0.875rem] text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </section>
  );
}
