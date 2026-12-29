"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Lock, LogIn, UserPlus, LogOut, ShieldAlert, CheckCircle2 } from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  MAX_ATTEMPTS_BEFORE_LOCK,
  readLockoutState,
  recordFailedAttempt,
  resetLockoutState,
  getRemainingLockoutMs,
  formatCountdown,
  type LockoutState,
} from "@/lib/login-rate-limit";

export default function LoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [lockout, setLockout] = useState<LockoutState>({
    failedAttempts: 0,
    lockoutLevel: 0,
    lockedUntil: null,
  });
  const [remainingMs, setRemainingMs] = useState(0);

  useEffect(() => {
    const state = readLockoutState();
    setLockout(state);
    setRemainingMs(getRemainingLockoutMs(state));

    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
    });
  }, []);

  useEffect(() => {
    if (remainingMs <= 0) return;
    const timer = window.setInterval(() => {
      const next = getRemainingLockoutMs(lockout);
      setRemainingMs(next);
      if (next <= 0) {
        window.clearInterval(timer);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockout, remainingMs]);

  const isLocked = remainingMs > 0;
  const attemptsLeft = Math.max(0, MAX_ATTEMPTS_BEFORE_LOCK - lockout.failedAttempts);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (isLocked) {
      setError(`Too many failed attempts. Try again in ${formatCountdown(remainingMs)}.`);
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({ email, password });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        setMessage("Check your email to confirm your account, then sign in.");
        setMode("signin");
        return;
      }

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError || !data.user) {
        const nextState = recordFailedAttempt();
        setLockout(nextState);
        const waitMs = getRemainingLockoutMs(nextState);
        setRemainingMs(waitMs);
        if (waitMs > 0) {
          setError(
            `Account temporarily locked after ${MAX_ATTEMPTS_BEFORE_LOCK} failed attempts. Wait ${formatCountdown(waitMs)}.`
          );
        } else {
          setError(
            `Invalid email or password. ${MAX_ATTEMPTS_BEFORE_LOCK - nextState.failedAttempts} attempt(s) remaining before lockout.`
          );
        }
        return;
      }

      resetLockoutState();
      setLockout({ failedAttempts: 0, lockoutLevel: 0, lockedUntil: null });
      setRemainingMs(0);
      setUserEmail(data.user.email ?? email);
      setMessage("Signed in successfully.");

      // Record login history
      await supabase.from("login_history").insert({
        user_id: data.user.id,
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleOAuth(provider: "google" | "apple") {
    setError(null);
    setMessage(null);
    if (isLocked) {
      setError(`Too many failed attempts. Try again in ${formatCountdown(remainingMs)}.`);
      return;
    }
    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Supabase is not configured yet.");
      return;
    }
    setLoading(true);
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });
      if (oauthError) {
        setError(oauthError.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setMessage("Signed out.");
  }

  return (
    <div className="section-container py-16 max-w-md mx-auto">
      <div className="card-premium p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-foreground">
            {userEmail ? "Your Account" : mode === "signin" ? "Sign in" : "Create account"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {userEmail
              ? "Your saved records and login history are synced via Supabase."
              : "Sync your GPA, CGPA, and attendance history across devices."}
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
            Supabase environment variables are not configured in this environment yet.
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-400">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {userEmail ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-secondary/50 p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Signed in as</p>
              <p className="text-sm font-semibold text-foreground break-all">{userEmail}</p>
            </div>
            <Link href="/dashboard" className="btn-primary w-full justify-center py-2.5 text-sm">
              Go to Dashboard
            </Link>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => handleOAuth("google")}
                disabled={isLocked || loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-border bg-background hover:bg-secondary py-2.5 text-sm font-medium text-foreground transition-colors disabled:opacity-50"
              >
                Continue with Google
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("apple")}
                disabled={isLocked || loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-border bg-background hover:bg-secondary py-2.5 text-sm font-medium text-foreground transition-colors disabled:opacity-50"
              >
                Continue with Apple
              </button>
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-border" />
              <span className="shrink mx-3 text-xs text-muted-foreground">or</span>
              <div className="flex-grow border-t border-border" />
            </div>

            {isLocked && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-center text-sm font-semibold text-rose-600 dark:text-rose-400">
                Locked — try again in {formatCountdown(remainingMs)}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLocked || loading}
                className="input-premium"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-sm font-medium text-foreground">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                minLength={6}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLocked || loading}
                className="input-premium"
                placeholder="••••••••"
              />
            </div>

            {mode === "signin" && !isLocked && lockout.failedAttempts > 0 && (
              <p className="text-xs text-muted-foreground">
                {attemptsLeft} attempt(s) remaining before a{" "}
                {10 * Math.pow(2, lockout.lockoutLevel)} minute lockout.
              </p>
            )}

            <button
              type="submit"
              disabled={isLocked || loading}
              className="btn-primary w-full justify-center gap-2 py-2.5 text-sm disabled:opacity-50"
            >
              {mode === "signin" ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              {loading ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
            </button>

            <div className="text-center text-xs text-muted-foreground">
              {mode === "signin" ? (
                <>
                  No account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signup");
                      setError(null);
                    }}
                    className="font-semibold text-primary hover:underline"
                  >
                    Create one
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signin");
                      setError(null);
                    }}
                    className="font-semibold text-primary hover:underline"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </form>
        )}

        <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
          After 5 failed attempts, sign-in pauses for 10 minutes, doubling on repeated lockouts
          (20m, 40m, etc.). Server-side rate limits are also enforced by Supabase Auth.
        </p>
      </div>
    </div>
  );
}
