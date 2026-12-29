import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use (Draft)",
  description: "Draft terms of use for UniGrade Pro.",
};

export default function TermsPage() {
  return (
    <div className="section-container py-12 max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
          Draft — For Owner Review
        </p>
        <h1 className="text-3xl font-black tracking-tight text-foreground mb-3">
          Terms of Use
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          UniGrade Pro is an independent educational utility and is{" "}
          <strong>not affiliated with any university</strong>.
        </p>
      </div>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">Estimates Only</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          All calculations and PDF exports are self-calculated estimates based on the values and
          grading rules you enter. They are <strong>not an official transcript</strong> and should
          always be verified against your university&apos;s official handbook or registrar.
        </p>
      </section>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">No Warranty</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          UniGrade Pro is provided &quot;as is&quot; without warranties of any kind. You are
          responsible for verifying your own academic standing and attendance compliance.
        </p>
      </section>
    </div>
  );
}
