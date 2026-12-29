"use client";

import { useState, useCallback, useEffect } from "react";
import { generateId } from "@/lib/utils";
import { calculateCGPA, SemesterEntry, CGPAResult } from "@/lib/calculations";

export const CGPA_SEMESTERS_KEY = "unigrade_cgpa_semesters";
export const CGPA_RESULT_KEY = "unigrade_cgpa_result";

const defaultSemester = (n: number): SemesterEntry => ({
  id: generateId(),
  label: `Semester ${n}`,
  gpa: null,
  credits: 24,
});

function persistCGPA(semesters: SemesterEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CGPA_SEMESTERS_KEY, JSON.stringify(semesters));
    const res = calculateCGPA(semesters);
    if (res.totalCredits > 0) {
      window.localStorage.setItem(CGPA_RESULT_KEY, JSON.stringify(res));
    } else {
      window.localStorage.removeItem(CGPA_RESULT_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

export function useCGPACalculator() {
  const [semesters, setSemesters] = useState<SemesterEntry[]>([
    defaultSemester(1),
    defaultSemester(2),
  ]);

  // Restore saved semesters once on client mount (never overwrites saved data with defaults)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(CGPA_SEMESTERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SemesterEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSemesters(parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const result: CGPAResult = calculateCGPA(semesters);

  const addSemester = useCallback(() => {
    setSemesters((prev) => {
      const next = [...prev, defaultSemester(prev.length + 1)];
      persistCGPA(next);
      return next;
    });
  }, []);

  const removeSemester = useCallback((id: string) => {
    setSemesters((prev) => {
      const next = prev.filter((s) => s.id !== id);
      persistCGPA(next);
      return next;
    });
  }, []);

  const updateSemester = useCallback(
    (id: string, field: keyof SemesterEntry, value: string | number | null) => {
      setSemesters((prev) => {
        const next = prev.map((s) => (s.id === id ? { ...s, [field]: value } : s));
        persistCGPA(next);
        return next;
      });
    },
    []
  );

  const resetSemesters = useCallback(() => {
    const fresh = [defaultSemester(1), defaultSemester(2)];
    setSemesters(fresh);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CGPA_SEMESTERS_KEY);
      window.localStorage.removeItem(CGPA_RESULT_KEY);
    }
  }, []);

  return {
    semesters,
    result,
    addSemester,
    removeSemester,
    updateSemester,
    resetSemesters,
  };
}
