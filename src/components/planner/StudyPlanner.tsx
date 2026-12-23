"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";

interface StudyTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

const DEFAULT_TASKS: StudyTask[] = [
  {
    id: "sample-1",
    title: "Revise Data Structures & Graph Algorithms",
    subject: "CSE",
    dueDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
    priority: "high",
    completed: false,
  },
  {
    id: "sample-2",
    title: "Submit DBMS Assignment #3",
    subject: "DBMS",
    dueDate: new Date(Date.now() + 6 * 86400000).toISOString().slice(0, 10),
    priority: "medium",
    completed: false,
  },
];

const TIMER_PRESETS = [
  { id: "focus", label: "Focus", minutes: 25 },
  { id: "short", label: "Short Break", minutes: 5 },
  { id: "long", label: "Long Break", minutes: 15 },
] as const;

function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

export function StudyPlanner() {
  const [tasks, setTasks] = useState<StudyTask[]>(DEFAULT_TASKS);
  const [hydrated, setHydrated] = useState(false);
  const [filter, setFilter] = useState<"all" | "upcoming" | "completed">("all");

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10)
  );
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");

  // Pomodoro state
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionsDone, setSessionsDone] = useState(0);

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("unigrade_planner_tasks_v1");
      if (savedTasks) setTasks(JSON.parse(savedTasks));
      const savedSessions = localStorage.getItem("unigrade_focus_sessions_v1");
      if (savedSessions) setSessionsDone(Number(savedSessions) || 0);
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("unigrade_planner_tasks_v1", JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks, hydrated]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === "focus") {
            setSessionsDone((s) => {
              const next = s + 1;
              try {
                localStorage.setItem("unigrade_focus_sessions_v1", String(next));
              } catch {
                // ignore
              }
              return next;
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode]);

  const switchMode = (nextMode: "focus" | "short" | "long") => {
    const preset = TIMER_PRESETS.find((p) => p.id === nextMode)!;
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(preset.minutes * 60);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const next: StudyTask = {
      id: `${Date.now()}`,
      title: title.trim(),
      subject: subject.trim() || "General",
      dueDate,
      priority,
      completed: false,
    };
    setTasks((prev) => [next, ...prev]);
    setTitle("");
    setSubject("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks
    .filter((t) => {
      if (filter === "upcoming") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const totalDuration =
    (TIMER_PRESETS.find((p) => p.id === mode)?.minutes ?? 25) * 60;
  const progress = 1 - secondsLeft / Math.max(1, totalDuration);
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const circumference = 2 * Math.PI * 88;

  return (
    <div className="section-container py-12 sm:py-16">
      <div className="mb-10 pb-6 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary mb-2">
            Productivity Workbench
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
            Study Planner &amp; Focus Timer
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-xl">
            Track upcoming exams, assignments, and daily focus sessions—saved privately in your browser.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs text-muted-foreground">Focus sessions completed</p>
          <p className="text-2xl font-semibold text-foreground tabular-nums">{sessionsDone}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Exam & Assignment Tracker */}
        <div className="lg:col-span-7 space-y-6">
          <form
            onSubmit={handleAdd}
            className="rounded-xl border border-border bg-card p-5 space-y-4"
          >
            <h2 className="text-sm font-semibold text-foreground">Add exam or assignment</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="e.g. OS Midterm Exam"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-premium sm:col-span-2"
                required
              />
              <input
                type="text"
                placeholder="Subject (e.g. CSE)"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="input-premium"
              />
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="input-premium"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {(["high", "medium", "low"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`px-3 py-1 rounded-md text-xs font-medium capitalize border transition-colors ${
                      priority === p
                        ? "border-primary bg-primary/12 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button type="submit" className="btn-primary gap-1.5 py-2 px-4 text-xs">
                <Plus className="h-3.5 w-3.5" />
                Add Task
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2 border-b border-border pb-3">
            {(["all", "upcoming", "completed"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                  filter === f
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="divide-y divide-border border-b border-border">
            <AnimatePresence initial={false}>
              {filteredTasks.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">
                  No tasks in this view yet. Add your next exam or deadline above.
                </p>
              ) : (
                filteredTasks.map((task) => {
                  const days = daysUntil(task.dueDate);
                  const dueLabel =
                    days < 0
                      ? `${Math.abs(days)}d overdue`
                      : days === 0
                        ? "Due today"
                        : `${days}d left`;

                  return (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                            task.completed
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border hover:border-primary"
                          }`}
                        >
                          {task.completed && <Check className="h-3.5 w-3.5" />}
                        </button>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium ${
                              task.completed
                                ? "line-through text-muted-foreground"
                                : "text-foreground"
                            }`}
                          >
                            {task.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <span>{task.subject}</span>
                            <span>·</span>
                            <span
                              className={
                                !task.completed && days <= 2
                                  ? "text-destructive font-medium"
                                  : ""
                              }
                            >
                              {dueLabel}
                            </span>
                            <span>·</span>
                            <span className="capitalize">{task.priority}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        className="p-1.5 text-muted-foreground hover:text-destructive transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Pomodoro Focus Timer */}
        <div className="lg:col-span-5 rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col items-center">
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-secondary mb-8">
            {TIMER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => switchMode(preset.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  mode === preset.id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="relative h-52 w-52 flex items-center justify-center mb-8">
            <svg viewBox="0 0 200 200" className="h-full w-full progress-ring-svg">
              <circle cx="100" cy="100" r="88" strokeWidth="6" className="gauge-track" />
              <circle
                cx="100"
                cy="100"
                r="88"
                strokeWidth="6"
                stroke="hsl(var(--primary))"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
                className="gauge-fill"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-semibold tracking-tight text-foreground tabular-nums">
                {mins}:{secs}
              </span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                {mode === "focus" ? "Focus" : "Break"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="btn-primary gap-2 min-w-[132px]"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "Pause" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => switchMode(mode)}
              className="btn-secondary px-3.5"
              aria-label="Reset timer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
