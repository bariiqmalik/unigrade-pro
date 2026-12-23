"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calculator,
  CalendarClock,
  LayoutDashboard,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const features = [
  {
    index: "01",
    icon: Calculator,
    title: "SGPA / GPA Calculator",
    description:
      "Credit-weighted semester calculations with instant updates and clean PDF report export.",
    href: "/calculator/gpa",
    tag: "Grades",
  },
  {
    index: "02",
    icon: TrendingUp,
    title: "CGPA Tracker",
    description:
      "Combine multiple semesters to track cumulative standing and model future targets.",
    href: "/calculator/cgpa",
    tag: "Progress",
  },
  {
    index: "03",
    icon: Users,
    title: "Attendance & Bunk Predictor",
    description:
      "Know exactly how many lectures you can miss safely—or must attend—to hit 75%.",
    href: "/calculator/attendance",
    tag: "Attendance",
  },
  {
    index: "04",
    icon: Target,
    title: "Required Marks Predictor",
    description:
      "Enter internal marks and see the exact final exam score needed for your target grade.",
    href: "/calculator/predictor",
    tag: "Exams",
  },
  {
    index: "05",
    icon: BookOpen,
    title: "Exam Score Calculator",
    description:
      "Combine internal, midterm, assignment, and end-term weights into your projected score.",
    href: "/calculator/exam",
    tag: "Scoring",
  },
  {
    index: "06",
    icon: CalendarClock,
    title: "Study Planner & Focus Timer",
    description:
      "Track exam countdowns, assignments, priorities, and run a built-in Pomodoro timer.",
    href: "/planner",
    tag: "New",
  },
  {
    index: "07",
    icon: LayoutDashboard,
    title: "Unified Dashboard",
    description:
      "See your academic summary, charts, and trends in one clean local-first overview.",
    href: "/dashboard",
    tag: "Overview",
  },
];

export function FeaturesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="features" className="py-20 sm:py-24 bg-background border-b border-border">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary mb-3">
              Student Toolkit
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
              Everything you need this semester.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Built to solve everyday university friction—not just calculate a number once after exams.
          </p>
        </motion.div>

        <div className="border-t border-border">
          {features.map((feature, i) => (
            <motion.div
              key={feature.href}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.42, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={feature.href}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center py-5 sm:py-6 border-b border-border transition-colors hover:bg-secondary/45 px-2 -mx-2 rounded-lg"
              >
                <div className="md:col-span-4 flex items-center gap-4">
                  <span className="text-xs font-mono text-muted-foreground w-6">
                    {feature.index}
                  </span>
                  <feature.icon className="h-4 w-4 text-primary shrink-0" />
                  <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                </div>

                <p className="md:col-span-6 text-sm text-muted-foreground leading-relaxed pl-10 md:pl-0">
                  {feature.description}
                </p>

                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 pl-10 md:pl-0">
                  <span
                    className={`text-[11px] font-medium uppercase tracking-wider px-2 py-0.5 rounded ${
                      feature.tag === "New"
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {feature.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
