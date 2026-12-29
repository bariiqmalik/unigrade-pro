import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description:
    "Draft privacy policy for UniGrade Pro. All calculator data stays in your browser.",
};

export default function PrivacyPage() {
  return (
    <div className="section-container py-12 max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
          Draft — For Owner Review
        </p>
        <h1 className="text-3xl font-black tracking-tight text-foreground mb-3">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          UniGrade Pro is an independent student utility and is <strong>not affiliated with any
          university</strong>. This document is a draft provided for review before legal sign-off.
        </p>
      </div>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">Data Storage</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          No account or login is required. All grades, credits, attendance counts, and planner
          entries you enter are stored locally in your browser&apos;s <code>localStorage</code> and
          are never sent to a UniGrade Pro database.
        </p>
      </section>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">Analytics & Advertising</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The site includes Vercel Speed Insights for aggregated web performance metrics. Google
          AdSense script is referenced in the layout; optional ad slots remain hidden until a valid
          ad unit ID is configured.
        </p>
      </section>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">Your Control</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You can clear all saved data at any time by clearing your browser&apos;s site storage
          for this domain. If you spot a calculation error, please open an issue on the public
          GitHub repository.
        </p>
      </section>
    </div>
  );
}
