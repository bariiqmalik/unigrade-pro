"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export type PixelMood = "legendary" | "happy" | "nervous" | "critical";

interface PixelAnimeCompanionProps {
  mood: PixelMood;
  percentage: number;
  className?: string;
}

const moodMeta: Record<
  PixelMood,
  {
    title: string;
    subtitle: string;
    badge: string;
    accent: string;
    border: string;
    bg: string;
    hair: string;
    blush: string;
    eye: string;
  }
> = {
  legendary: {
    title: "PERFECT 100%!",
    subtitle: "S-Rank Scholar! Keep that streak alive!",
    badge: "LVL 99 · S-RANK",
    accent: "text-amber-400",
    border: "border-amber-400/50",
    bg: "bg-amber-500/10",
    hair: "#38bdf8",
    blush: "#fb7185",
    eye: "#fbbf24",
  },
  happy: {
    title: "GOOD ATTENDANCE",
    subtitle: "You're safe! Smooth sailing ahead.",
    badge: "SAFE · BUFF +1",
    accent: "text-emerald-400",
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/10",
    hair: "#a78bfa",
    blush: "#fda4af",
    eye: "#10b981",
  },
  nervous: {
    title: "WATCH OUT · 70% ZONE",
    subtitle: "Getting close! Don't skip the next one.",
    badge: "WARN · HP LOW",
    accent: "text-amber-400",
    border: "border-amber-500/40",
    bg: "bg-amber-500/10",
    hair: "#f472b6",
    blush: "#fca5a5",
    eye: "#f59e0b",
  },
  critical: {
    title: "CRITICAL ALERT",
    subtitle: "Attend consecutive classes to recover!",
    badge: "DANGER · BOSS HIT",
    accent: "text-rose-400",
    border: "border-rose-500/50",
    bg: "bg-rose-500/10",
    hair: "#fb7185",
    blush: "#f43f5e",
    eye: "#f43f5e",
  },
};

function PixelMascotSvg({ mood }: { mood: PixelMood }) {
  const m = moodMeta[mood];

  return (
    <svg
      viewBox="0 0 16 16"
      className="h-20 w-20 shrink-0"
      style={{ imageRendering: "pixelated" }}
      shapeRendering="crispEdges"
      aria-label={`Pixel anime character feeling ${mood}`}
    >
      {/* Hair back */}
      <rect x="2" y="2" width="12" height="10" fill={m.hair} />
      <rect x="1" y="4" width="14" height="6" fill={m.hair} />
      {/* Hair spikes / bangs */}
      <rect x="3" y="1" width="10" height="2" fill={m.hair} />
      <rect x="4" y="0" width="3" height="1" fill={m.hair} />
      <rect x="9" y="0" width="3" height="1" fill={m.hair} />

      {/* Face skin */}
      <rect x="3" y="5" width="10" height="6" fill="#fde6d0" />
      <rect x="4" y="11" width="8" height="1" fill="#fde6d0" />

      {/* Hair bangs overhang */}
      <rect x="3" y="4" width="10" height="1" fill={m.hair} />
      <rect x="3" y="5" width="2" height="1" fill={m.hair} />
      <rect x="7" y="5" width="2" height="1" fill={m.hair} />
      <rect x="11" y="5" width="2" height="1" fill={m.hair} />

      {/* Eyes by mood */}
      {mood === "legendary" ? (
        <>
          <rect x="4" y="7" width="2" height="2" fill={m.eye} />
          <rect x="10" y="7" width="2" height="2" fill={m.eye} />
          <rect x="5" y="7" width="1" height="1" fill="#ffffff" />
          <rect x="11" y="7" width="1" height="1" fill="#ffffff" />
        </>
      ) : mood === "happy" ? (
        <>
          <rect x="4" y="7" width="2" height="2" fill="#1e293b" />
          <rect x="10" y="7" width="2" height="2" fill="#1e293b" />
          <rect x="4" y="7" width="1" height="1" fill="#ffffff" />
          <rect x="10" y="7" width="1" height="1" fill="#ffffff" />
        </>
      ) : mood === "nervous" ? (
        <>
          <rect x="4" y="8" width="2" height="1" fill="#1e293b" />
          <rect x="10" y="8" width="2" height="1" fill="#1e293b" />
          {/* Sweat drop */}
          <rect x="13" y="5" width="1" height="2" fill="#38bdf8" />
        </>
      ) : (
        <>
          <rect x="4" y="7" width="1" height="1" fill="#1e293b" />
          <rect x="5" y="8" width="1" height="1" fill="#1e293b" />
          <rect x="10" y="8" width="1" height="1" fill="#1e293b" />
          <rect x="11" y="7" width="1" height="1" fill="#1e293b" />
        </>
      )}

      {/* Blush */}
      <rect x="3" y="9" width="2" height="1" fill={m.blush} opacity="0.8" />
      <rect x="11" y="9" width="2" height="1" fill={m.blush} opacity="0.8" />

      {/* Mouth */}
      {mood === "legendary" || mood === "happy" ? (
        <>
          <rect x="7" y="9" width="2" height="1" fill="#be123c" />
          {mood === "legendary" && <rect x="6" y="10" width="4" height="1" fill="#fb7185" />}
        </>
      ) : mood === "nervous" ? (
        <rect x="6" y="10" width="4" height="1" fill="#9f1239" />
      ) : (
        <>
          <rect x="6" y="10" width="4" height="1" fill="#1e293b" />
          <rect x="7" y="9" width="2" height="1" fill="#1e293b" />
        </>
      )}

      {/* School uniform collar / shoulders */}
      <rect x="4" y="12" width="8" height="3" fill="#1e293b" />
      <rect x="6" y="12" width="4" height="2" fill="#f8fafc" />
      <rect x="7" y="12" width="2" height="3" fill={m.eye} />
      <rect x="3" y="13" width="1" height="2" fill="#1e293b" />
      <rect x="12" y="13" width="1" height="2" fill="#1e293b" />
    </svg>
  );
}

const confettiPixels = [
  { x: -52, y: -38, color: "#fbbf24" },
  { x: 54, y: -40, color: "#34d399" },
  { x: -34, y: -52, color: "#38bdf8" },
  { x: 36, y: -50, color: "#f472b6" },
  { x: -64, y: -12, color: "#a78bfa" },
  { x: 64, y: -14, color: "#fbbf24" },
];

export function PixelAnimeCompanion({
  mood,
  percentage,
  className,
}: PixelAnimeCompanionProps) {
  const meta = moodMeta[mood];

  const mascotAnim =
    mood === "legendary"
      ? { y: [0, -10, 0, -6, 0], rotate: [0, -4, 4, -2, 0] }
      : mood === "happy"
        ? { y: [0, -5, 0] }
        : mood === "nervous"
          ? { x: [0, -2, 2, -2, 0] }
          : { x: [0, -5, 5, -4, 4, 0], y: [0, -2, 0] };

  return (
    <motion.div
      key={mood}
      initial={{ opacity: 0, scale: 0.94, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden rounded-xl border-2 p-4 flex items-center gap-4 shadow-[4px_4px_0_rgba(0,0,0,0.45)]",
        meta.bg,
        meta.border,
        className
      )}
    >
      {/* Celebratory pixel confetti burst on 100% */}
      <AnimatePresence>
        {mood === "legendary" &&
          confettiPixels.map((p, i) => (
            <motion.span
              key={`pixel-${i}-${percentage}`}
              initial={{ opacity: 1, x: 38, y: 38, scale: 0 }}
              animate={{
                opacity: [1, 1, 0],
                x: 38 + p.x,
                y: 38 + p.y,
                scale: [0, 1.2, 0.8],
              }}
              transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.8, delay: i * 0.08 }}
              className="pointer-events-none absolute h-2 w-2"
              style={{ backgroundColor: p.color, imageRendering: "pixelated" }}
            />
          ))}
      </AnimatePresence>

      {/* Animated Pixel Anime Mascot */}
      <motion.div
        animate={mascotAnim}
        transition={{
          duration: mood === "critical" ? 0.5 : mood === "legendary" ? 0.9 : 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 rounded-lg border border-white/15 bg-black/30 p-1.5"
      >
        <PixelMascotSvg mood={mood} />
      </motion.div>

      {/* Pixel Status Text */}
      <div className="relative z-10 min-w-0 flex-1">
        <span
          className={cn(
            "inline-block font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border mb-1",
            meta.border,
            meta.accent,
            "bg-black/30"
          )}
        >
          {meta.badge}
        </span>
        <div className={cn("font-mono text-sm font-black tracking-wide", meta.accent)}>
          {meta.title}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{meta.subtitle}</p>
      </div>
    </motion.div>
  );
}
