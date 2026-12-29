import type { Metadata } from "next";
import Link from "next/link";
import { UNIVERSITY_CONFIG } from "@/config/university";

export const metadata: Metadata = {
  title: "How We Calculate",
  description:
    "Exact formulas and worked examples for GPA, CGPA, attendance percentage, exam score, and required marks in UniGrade Pro.",
};

export default function HowWeCalculatePage() {
  return (
    <div className="section-container py-12 max-w-4xl">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
          Transparency
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground mb-3">
          How We Calculate
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Every calculator in UniGrade Pro runs locally in your browser using the formulas below.
          Results are self-calculated and are not an official university transcript.
        </p>
      </div>

      <div className="space-y-8">
        <section className="card-premium p-6 space-y-3">
          <h2 className="text-xl font-bold text-foreground">1. Semester GPA (SGPA)</h2>
          <p className="text-sm text-muted-foreground font-mono bg-secondary/60 rounded-lg p-3">
            GPA = Σ(grade_points × credits) ÷ Σ(credits)
          </p>
          <p className="text-sm text-muted-foreground">
            <strong>Worked example:</strong> 4 cr O (10 pts), 3 cr A (8 pts), 3 cr B+ (7 pts)
            → (4×10 + 3×8 + 3×7) ÷ (4 + 3 + 3) = 85 ÷ 10 = <strong>8.50</strong>.
          </p>
        </section>

        <section className="card-premium p-6 space-y-3">
          <h2 className="text-xl font-bold text-foreground">2. Cumulative GPA (CGPA)</h2>
          <p className="text-sm text-muted-foreground font-mono bg-secondary/60 rounded-lg p-3">
            CGPA = Σ(semester_gpa × semester_credits) ÷ Σ(semester_credits)
          </p>
          <p className="text-sm text-muted-foreground">
            Blank semesters are ignored. A real entered GPA of <strong>0.00</strong> is counted.
            <br />
            <strong>Worked example:</strong> 8.0 (20 cr) + 9.0 (30 cr) → (160 + 270) ÷ 50 ={" "}
            <strong>8.60</strong>.
          </p>
        </section>

        <section className="card-premium p-6 space-y-3">
          <h2 className="text-xl font-bold text-foreground">3. Attendance (75% rule)</h2>
          <p className="text-sm text-muted-foreground font-mono bg-secondary/60 rounded-lg p-3">
            Percentage = (attended ÷ total) × 100
            <br />
            Classes needed = ceil((0.75 × total − attended) ÷ 0.25)
            <br />
            Max missable = floor((attended ÷ 0.75) − total)
          </p>
          <p className="text-sm text-muted-foreground">
            <strong>Worked examples:</strong> 30/40 → 75.0%, can miss <strong>0</strong>. 20/40 →
            50.0%, must attend next <strong>40</strong> consecutive classes.
          </p>
        </section>

        <section className="card-premium p-6 space-y-3">
          <h2 className="text-xl font-bold text-foreground">4. Required Final Exam Marks</h2>
          <p className="text-sm text-muted-foreground font-mono bg-secondary/60 rounded-lg p-3">
            Required final % = ceil(((target − current) ÷ final_weight) × 100)
          </p>
          <p className="text-sm text-muted-foreground">
            Current score is treated as points earned out of <code>(100 − final_weight)</code>, with
            floating-point epsilon guards before rounding up.
            <br />
            <strong>Worked examples (weight 40%):</strong> 55/60 targeting 70 (A) →{" "}
            <strong>38%</strong>. 60/60 targeting 90 (O) → <strong>75%</strong>.
          </p>
        </section>

        <section className="card-premium p-6 space-y-3">
          <h2 className="text-xl font-bold text-foreground">5. Current Default Grade Scale</h2>
          <p className="text-xs text-muted-foreground">
            Active configuration: {UNIVERSITY_CONFIG.name} (not affiliated with any university).
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-2 pr-4">Grade</th>
                  <th className="py-2 pr-4">Label</th>
                  <th className="py-2 pr-4">Points</th>
                  <th className="py-2">Min Marks</th>
                </tr>
              </thead>
              <tbody>
                {UNIVERSITY_CONFIG.gradeScale.map((g) => (
                  <tr key={g.letter} className="border-b border-border/50">
                    <td className="py-2 pr-4 font-bold">{g.letter}</td>
                    <td className="py-2 pr-4 text-muted-foreground">{g.label}</td>
                    <td className="py-2 pr-4">{g.points}</td>
                    <td className="py-2">{g.minMarks}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/calculator/gpa" className="btn-primary text-sm px-5 py-2.5">
            Open GPA Calculator
          </Link>
          <Link
            href="/privacy"
            className="text-sm font-medium px-5 py-2.5 rounded-xl border border-border hover:bg-secondary transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
