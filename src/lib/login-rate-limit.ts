export const MAX_ATTEMPTS_BEFORE_LOCK = 5;
export const BASE_LOCKOUT_MS = 10 * 60 * 1000; // 10 minutes
const STORAGE_KEY = "unigrade_login_lockout";

export interface LockoutState {
  failedAttempts: number;
  lockoutLevel: number;
  lockedUntil: number | null;
}

const DEFAULT_STATE: LockoutState = {
  failedAttempts: 0,
  lockoutLevel: 0,
  lockedUntil: null,
};

export function readLockoutState(): LockoutState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LockoutState>;
    return {
      failedAttempts: typeof parsed.failedAttempts === "number" ? parsed.failedAttempts : 0,
      lockoutLevel: typeof parsed.lockoutLevel === "number" ? parsed.lockoutLevel : 0,
      lockedUntil: typeof parsed.lockedUntil === "number" ? parsed.lockedUntil : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeLockoutState(state: LockoutState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function recordFailedAttempt(now: number = Date.now()): LockoutState {
  const prev = readLockoutState();
  const nextFailed = prev.failedAttempts + 1;

  if (nextFailed >= MAX_ATTEMPTS_BEFORE_LOCK) {
    const nextLevel = prev.lockoutLevel + 1;
    // Exponential backoff: 10 min, 20 min, 40 min, 80 min, ...
    const durationMs = BASE_LOCKOUT_MS * Math.pow(2, nextLevel - 1);
    const next: LockoutState = {
      failedAttempts: 0,
      lockoutLevel: nextLevel,
      lockedUntil: now + durationMs,
    };
    writeLockoutState(next);
    return next;
  }

  const next: LockoutState = {
    ...prev,
    failedAttempts: nextFailed,
  };
  writeLockoutState(next);
  return next;
}

export function resetLockoutState() {
  writeLockoutState(DEFAULT_STATE);
}

export function getRemainingLockoutMs(state: LockoutState, now: number = Date.now()): number {
  if (!state.lockedUntil) return 0;
  return Math.max(0, state.lockedUntil - now);
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
