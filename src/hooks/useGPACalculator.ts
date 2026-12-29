"use client";

import { useState, useCallback, useEffect } from "react";
import { generateId } from "@/lib/utils";
import {
  calculateGPA,
  SubjectEntry,
  GPAResult,
} from "@/lib/calculations";
import { UNIVERSITY_CONFIG } from "@/config/university";

export const GPA_SUBJECTS_KEY = "unigrade_gpa_subjects";
export const GPA_RESULT_KEY = "unigrade_gpa_result";

const defaultSubject = (): SubjectEntry => ({
  id: generateId(),
  name: "",
  credits: UNIVERSITY_CONFIG.defaultCredits,
  grade: "A",
});

function persistGPA(subjects: SubjectEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GPA_SUBJECTS_KEY, JSON.stringify(subjects));
    const res = calculateGPA(subjects);
    if (res.totalCredits > 0) {
      window.localStorage.setItem(GPA_RESULT_KEY, JSON.stringify(res));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function useGPACalculator(initialSubjects?: SubjectEntry[]) {
  const [subjects, setSubjects] = useState<SubjectEntry[]>(
    initialSubjects ?? [defaultSubject(), defaultSubject(), defaultSubject()]
  );

  // Restore saved subjects once on client mount (never overwrites saved data with defaults)
  useEffect(() => {
    if (initialSubjects || typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(GPA_SUBJECTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SubjectEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSubjects(parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }, [initialSubjects]);

  const result: GPAResult = calculateGPA(subjects);

  const addSubject = useCallback(() => {
    setSubjects((prev) => {
      const next = [...prev, defaultSubject()];
      persistGPA(next);
      return next;
    });
  }, []);

  const removeSubject = useCallback((id: string) => {
    setSubjects((prev) => {
      const next = prev.filter((s) => s.id !== id);
      persistGPA(next);
      return next;
    });
  }, []);

  const updateSubject = useCallback(
    (id: string, field: keyof SubjectEntry, value: string | number) => {
      setSubjects((prev) => {
        const next = prev.map((s) => (s.id === id ? { ...s, [field]: value } : s));
        persistGPA(next);
        return next;
      });
    },
    []
  );

  const resetSubjects = useCallback(() => {
    const fresh = [defaultSubject(), defaultSubject(), defaultSubject()];
    setSubjects(fresh);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(GPA_SUBJECTS_KEY);
      window.localStorage.removeItem(GPA_RESULT_KEY);
    }
  }, []);

  return {
    subjects,
    result,
    addSubject,
    removeSubject,
    updateSubject,
    resetSubjects,
  };
}
