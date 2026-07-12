"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Briefcase, Globe, BarChart3, Users, Rocket } from "lucide-react";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const metrics = [
  { icon: TrendingUp, value: 67, suffix: "%", label: "Average Salary Increase", description: "Within 2 years of graduation", color: "#0F62FE" },
  { icon: Briefcase, value: 84, suffix: "%", label: "Promotion Rate", description: "Got promoted within 18 months", color: "#22C55E" },
  { icon: Globe, value: 42, suffix: "%", label: "Career Switch", description: "Successfully switched careers", color: "#8B5CF6" },
  { icon: BarChart3, value: 38, suffix: "%", label: "International Mobility", description: "Moved to a new country", color: "#06B6D4" },
  { icon: Users, value: 91, suffix: "%", label: "Leadership Growth", description: "Moved to leadership roles", color: "#F59E0B" },
  { icon: Rocket, value: 23, suffix: "%", label: "Entrepreneurship", description: "Started their own ventures", color: "#E11D48" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayed, setDisplayed] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * value);
      setDisplayed(start);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {displayed}{suffix}
    </span>
  );
}

export default function CareerOutcomes() {
  return (
    <section id="outcomes" className="section-padding bg-foreground/[0.02]">
      <div className="container-wide">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem} className="text-center mb-14">
            <span className="text-caption mb-3 block">Career Impact</span>
            <h2 className="text-display-md text-foreground mb-3">
              Real outcomes, real growth
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto">
              Data from 10,000+ alumni across our partner programs. Your career transformation starts here.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {metrics.map((metric) => (
              <motion.div
                key={metric.label}
                variants={staggerItem}
                className="card-base p-6 sm:p-7 group hover:shadow-md"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${metric.color}10` }}
                >
                  <metric.icon className="w-5 h-5" style={{ color: metric.color }} />
                </div>

                <div className="text-3xl sm:text-4xl font-bold text-foreground tracking-[-0.03em] mb-1">
                  <AnimatedNumber value={metric.value} suffix={metric.suffix} />
                </div>

                <h3 className="text-[0.9rem] font-semibold text-foreground mb-1">
                  {metric.label}
                </h3>

                <p className="text-[0.8rem] text-secondary-light">
                  {metric.description}
                </p>

                {/* Progress bar */}
                <div className="mt-4 h-1 bg-foreground/[0.04] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: metric.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${metric.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
