import { describe, it, expect } from "vitest";
import {
  calculateGPA,
  calculateCGPA,
  calculateAttendance,
  calculateRequiredMarks,
} from "./calculations";

describe("calculateRequiredMarks", () => {
  it("treats current score as points out of (100 - finalWeight): 55/60, target 70 (A), weight 40 -> 38", () => {
    const result = calculateRequiredMarks(55, "A", 40);
    expect(result.requiredMarks).toBe(38);
    expect(result.isAchievable).toBe(true);
  });

  it("treats current score as points out of (100 - finalWeight): 60/60, target 90 (O), weight 40 -> 75", () => {
    const result = calculateRequiredMarks(60, "O", 40);
    expect(result.requiredMarks).toBe(75);
    expect(result.isAchievable).toBe(true);
  });

  it("guards against floating-point rounding errors", () => {
    // 58/60, target 70 (A), weight 40 -> (70 - 58) / 40 * 100 = 30 exact
    const result = calculateRequiredMarks(58, "A", 40);
    expect(result.requiredMarks).toBe(30);
    // 42/60, target 70 (A), weight 40 -> (70 - 42) / 40 * 100 = 70 exact
    const result2 = calculateRequiredMarks(42, "A", 40);
    expect(result2.requiredMarks).toBe(70);
  });

  it("returns 0 when grade is already secured", () => {
    const result = calculateRequiredMarks(50, "P", 40);
    expect(result.requiredMarks).toBe(0);
    expect(result.isAchievable).toBe(true);
  });

  it("marks unachievable when required score > 100", () => {
    const result = calculateRequiredMarks(40, "O", 40);
    expect(result.requiredMarks).toBe(125);
    expect(result.isAchievable).toBe(false);
  });
});

describe("calculateCGPA", () => {
  it("ignores blank semesters (null/NaN gpa) but counts a real GPA of 0", () => {
    const withBlank = calculateCGPA([
      { id: "1", label: "Sem 1", gpa: 8.5, credits: 20 },
      { id: "2", label: "Sem 2", gpa: null, credits: 20 },
    ]);
    expect(withBlank.cgpa).toBeCloseTo(8.5, 2);
    expect(withBlank.totalCredits).toBe(20);

    const withZero = calculateCGPA([
      { id: "1", label: "Sem 1", gpa: 8.0, credits: 20 },
      { id: "2", label: "Sem 2", gpa: 0, credits: 20 },
    ]);
    expect(withZero.cgpa).toBeCloseTo(4.0, 2);
    expect(withZero.totalCredits).toBe(40);
  });

  it("calculates weighted CGPA: 8.0 (20 cr) + 9.0 (30 cr) -> 8.60", () => {
    const result = calculateCGPA([
      { id: "1", label: "Sem 1", gpa: 8.0, credits: 20 },
      { id: "2", label: "Sem 2", gpa: 9.0, credits: 30 },
    ]);
    expect(result.cgpa).toBeCloseTo(8.6, 2);
    expect(result.totalCredits).toBe(50);
  });
});

describe("calculateGPA", () => {
  it("calculates weighted GPA: 4 cr O (10), 3 cr A (8), 3 cr B+ (7) -> 8.50", () => {
    const result = calculateGPA([
      { id: "1", name: "Math", credits: 4, grade: "O" },
      { id: "2", name: "Physics", credits: 3, grade: "A" },
      { id: "3", name: "Chem", credits: 3, grade: "B+" },
    ]);
    expect(result.gpa).toBeCloseTo(8.5, 2);
    expect(result.totalCredits).toBe(10);
    expect(result.totalGradePoints).toBe(85);
  });
});

describe("calculateAttendance", () => {
  it("30/40 at 75% -> can miss 0, need 0", () => {
    const result = calculateAttendance(30, 40);
    expect(result.percentage).toBeCloseTo(75, 2);
    expect(result.maxMissable).toBe(0);
    expect(result.classesNeededFor75).toBe(0);
  });

  it("20/40 at 75% -> attend next 40", () => {
    const result = calculateAttendance(20, 40);
    expect(result.percentage).toBeCloseTo(50, 2);
    expect(result.classesNeededFor75).toBe(40);
    expect(result.maxMissable).toBe(0);
  });

  it("handles 0 total classes gracefully", () => {
    const result = calculateAttendance(0, 0);
    expect(result.percentage).toBe(0);
    expect(result.classesNeededFor75).toBe(0);
    expect(result.maxMissable).toBe(0);
  });
});
