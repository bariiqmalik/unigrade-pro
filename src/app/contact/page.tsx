import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to contact the maintainer of UniGrade Pro or report a wrong result.",
};

export default function ContactPage() {
  return (
    <div className="section-container py-12 max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-foreground mb-3">
          Contact
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Found a bug, a wrong calculation result, or have feedback?
        </p>
      </div>

      <section className="card-premium p-6 space-y-3">
        <h2 className="text-lg font-bold text-foreground">Report a Wrong Result</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Open an issue on GitHub with the calculator name, inputs, expected result, and actual
          result:
        </p>
        <a
          href="https://github.com/bariiqmalik/unigrade-pro/issues/new"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex text-sm px-4 py-2"
        >
          Open a GitHub Issue
        </a>
      </section>

      <section className="card-premium p-6 space-y-2">
        <h2 className="text-lg font-bold text-foreground">Direct Email</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Direct contact email has not been configured yet. Provide your preferred email address
          and it will be added here.
        </p>
      </section>
    </div>
  );
}
