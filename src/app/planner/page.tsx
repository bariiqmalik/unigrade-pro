import type { Metadata } from "next";
import { StudyPlanner } from "@/components/planner/StudyPlanner";

export const metadata: Metadata = {
  title: "Study Planner & Pomodoro Focus Timer",
  description:
    "Track upcoming exams, assignments, and deadlines with countdowns and a built-in Pomodoro focus timer. Free and saved locally.",
};

export default function PlannerPage() {
  return <StudyPlanner />;
}
