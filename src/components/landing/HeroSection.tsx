"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CalendarClock,
  Check,
  TrendingUp,
} from "lucide-react";
import { PixelAnimeCompanion, type PixelMood } from "@/components/shared/PixelAnimeCompanion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  // Interactive mini attendance bunk/safe preview right inside the hero
  const [attended, setAttended] = useState(30);
  const [total, setTotal] = useState(40);
  const safeAttended = Math.min(attended, total);
  const pct = total > 0 ? (safeAttended / total) * 100 : 0;
  const isSafe = pct >= 75;
  const need = isSafe ? 0 : Math.ceil((0.75 * total - safeAttended) / 0.25);
  const canMiss = isSafe ? Math.floor(safeAttended / 0.75 - total) : 0;
  const pixelMood: PixelMood =
    pct >= 99.9 ? "legendary" : pct >= 75 ? "happy" : pct >= 65 ? "nervous" : "critical";

  return (
    <section className="relative hero-bg grid-pattern border-b border-border overflow-hidden">
      <div className="section-container py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Clean Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="text-xs font-medium uppercase tracking-[0.18em] text-primary mb-5"
            >
              Student Academic Workbench · 10-Point Scale
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.035em] leading-[1.04] text-foreground mb-6"
            >
              Grades, attendance &amp; deadlines —{" "}
              <span className="text-muted-foreground font-normal">
                finally in one calm place.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl"
            >
              Calculate SGPA &amp; CGPA, predict exactly how many classes you can
              miss safely, estimate required final exam marks, and stay ahead of
              assignments with a built-in study planner and focus timer.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <Link href="/calculator/gpa" className="btn-primary gap-2">
                <Calculator className="h-4 w-4" />
                Open GPA Calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/planner" className="btn-secondary gap-2">
                <CalendarClock className="h-4 w-4" />
                Study Planner &amp; Timer
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground pt-6 border-t border-border"
            >
              {[
                "No sign-up required",
                "Saved locally in your browser",
                "Instant PDF report export",
                "100% free",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right: Live Interactive Quick-Check Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Live Preview
                  </p>
                  <h2 className="text-base font-semibold text-foreground mt-0.5">
                    75% Attendance Check
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${
                    isSafe
                      ? "bg-primary/12 text-primary"
                      : "bg-destructive/12 text-destructive"
                  }`}
                >
                  {isSafe ? "Safe" : "At Risk"}
                </span>
              </div>

              <div className="mb-5">
                <PixelAnimeCompanion mood={pixelMood} percentage={pct} />
              </div>

              <div className="flex items-baseline justify-between mb-6">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground tabular-nums">
                  {pct.toFixed(1)}%
                </span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {safeAttended} / {total} classes
                </span>
              </div>

              {/* Clean progress bar with 75% threshold tick */}
              <div className="relative h-2 w-full rounded-full bg-secondary mb-6 overflow-visible">
                <motion.div
                  className={`h-full rounded-full ${isSafe ? "bg-primary" : "bg-destructive"}`}
                  animate={{ width: `${Math.min(100, pct)}%` }}
                  transition={{ duration: 0.25, ease: EASE }}
                />
                <span
                  className="absolute -top-1.5 h-5 w-px bg-foreground/70"
                  style={{ left: "75%" }}
                  title="75% minimum requirement"
                />
              </div>

              <div className="space-y-4 mb-6">
                <label className="block">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                    <span>Classes attended</span>
                    <span className="font-medium text-foreground tabular-nums">{safeAttended}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={total}
                    value={safeAttended}
                    onChange={(e) => setAttended(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                    <span>Total classes held</span>
                    <span className="font-medium text-foreground tabular-nums">{total}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={total}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setTotal(next);
                      if (attended > next) setAttended(next);
                    }}
                    className="w-full accent-primary cursor-pointer"
                  />
                </label>
              </div>

              <div className="rounded-lg bg-secondary/70 border border-border px-4 py-3 text-sm text-foreground flex items-center justify-between gap-3">
                <span>
                  {isSafe ? (
                    <>
                      You can safely skip{" "}
                      <strong className="font-semibold text-primary">
                        {canMiss} {canMiss === 1 ? "class" : "classes"}
                      </strong>
                    </>
                  ) : (
                    <>
                      Attend the next{" "}
                      <strong className="font-semibold text-destructive">
                        {need} {need === 1 ? "class" : "classes"}
                      </strong>
                    </>
                  )}
                </span>
                <Link
                  href="/calculator/attendance"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  Full tool <TrendingUp className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
