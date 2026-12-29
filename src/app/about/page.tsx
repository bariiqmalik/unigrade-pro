import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About UniGrade Pro — an independent, browser-first academic calculator.",
};

export default function AboutPage() {
  return (
    <div className="section-container py-12 max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-foreground mb-3">
          About UniGrade Pro
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          UniGrade Pro is an independent, open-source set of academic calculators built for
          university students by{" "}
          <a
            href="https://github.com/bariiqmalik"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground hover:underline"
          >
            Bariq Malik
          </a>
          . It is <strong>not affiliated with any university</strong>.
        </p>
      </div>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">How It Works</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Every calculation runs in your browser using documented formulas. You can inspect every
          formula on the{" "}
          <Link href="/how-we-calculate" className="text-primary hover:underline">
            How We Calculate
          </Link>{" "}
          page or review the source code on{" "}
          <a
            href="https://github.com/bariiqmalik/unigrade-pro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </section>
    </div>
  );
}
