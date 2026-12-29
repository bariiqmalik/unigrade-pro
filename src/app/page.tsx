import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { GradeTableSection } from "@/components/landing/GradeTableSection";
import AdBanner from "@/components/AdBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schemas";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UniGrade Pro — Student Grade Calculator",
  description:
    "Calculate GPA, CGPA, attendance percentage, exam scores and predict required marks. Free, private, browser-based academic calculators for students.",
};

export default function HomePage() {
  return (
    <>
      {/* BreadcrumbList — establishes homepage as root entity */}
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", url: "https://unigrade-pro.vercel.app" },
        ])}
      />

      <HeroSection />

      {/* Optional ad slot — renders only when configured with a real slot ID */}
      <AdBanner />

      <FeaturesSection />
      <GradeTableSection />
    </>
  );
}