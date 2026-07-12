"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Phone, Sparkles } from "lucide-react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function LeadCapture() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", program: "", experience: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-foreground text-background">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left - Content */}
          <motion.div variants={staggerItem}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.08] text-white/60 text-[0.75rem] font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Free Expert Consultation
            </span>

            <h2 className="text-display-md !text-background mb-4">
              Discover programs aligned with your next promotion
            </h2>

            <p className="text-body-lg !text-background/60 mb-8 max-w-md">
              Our career counselors have helped 10,000+ professionals find their perfect program. Get personalized recommendations in 15 minutes.
            </p>

            <div className="space-y-4">
              {[
                "Free 1-on-1 career counseling",
                "Personalized program shortlisting",
                "Scholarship eligibility check",
                "Application and visa support",
                "No obligation, 100% free",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-success shrink-0" />
                  <span className="text-[0.9rem] text-background/70">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 pt-8 border-t border-white/10">
              <Phone className="w-5 h-5 text-background/40" />
              <div>
                <div className="text-[0.8rem] text-background/40">Call us directly</div>
                <div className="text-[0.95rem] font-semibold text-background">+91 98765 43210</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div variants={staggerItem}>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="bg-white/[0.06] border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[0.8rem] font-medium text-background/60 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-background placeholder:text-background/30 text-[0.9rem] focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.8rem] font-medium text-background/60 mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-background placeholder:text-background/30 text-[0.9rem] focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.8rem] font-medium text-background/60 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-background placeholder:text-background/30 text-[0.9rem] focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.8rem] font-medium text-background/60 mb-1.5">Interested In</label>
                    <select
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-background text-[0.9rem] focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="text-foreground">Select a program</option>
                      <option value="mba" className="text-foreground">MBA</option>
                      <option value="ai" className="text-foreground">Artificial Intelligence</option>
                      <option value="data-science" className="text-foreground">Data Science</option>
                      <option value="doctorate" className="text-foreground">Doctorate</option>
                      <option value="study-abroad" className="text-foreground">Study Abroad</option>
                      <option value="other" className="text-foreground">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[0.8rem] font-medium text-background/60 mb-1.5">Work Experience</label>
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-background text-[0.9rem] focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="text-foreground">Select experience</option>
                      <option value="0-2" className="text-foreground">0-2 years</option>
                      <option value="2-5" className="text-foreground">2-5 years</option>
                      <option value="5-10" className="text-foreground">5-10 years</option>
                      <option value="10+" className="text-foreground">10+ years</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-white font-medium text-[0.9375rem] rounded-xl hover:bg-accent-hover transition-all hover:shadow-lg"
                >
                  Book Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[0.75rem] text-background/30 text-center mt-4">
                  No spam. Unsubscribe anytime. We respect your privacy.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/[0.06] border border-white/10 rounded-2xl p-8 sm:p-10 text-center backdrop-blur-sm"
              >
                <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-heading-lg !text-background mb-2">
                  Thank you, {formData.name}!
                </h3>
                <p className="text-body !text-background/60 mb-6">
                  Our counselor will reach out to you within 24 hours with personalized program recommendations.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-[0.85rem] text-accent hover:underline"
                >
                  Submit another inquiry
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
