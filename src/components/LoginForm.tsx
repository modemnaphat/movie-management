"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

import { ThemeToggle } from "@/components/ThemeProvider";

type LoginFormProps = {
  callbackUrl: string;
  authError?: string;
};

const COLLAGE_POSTERS = [
  { hue: 350, label: "Drama" },
  { hue: 215, label: "Sci-Fi" },
  { hue: 30, label: "Action" },
  { hue: 280, label: "Mystery" },
  { hue: 160, label: "Comedy" },
  { hue: 10, label: "Thriller" },
  { hue: 200, label: "Romance" },
  { hue: 45, label: "Documentary" },
  { hue: 320, label: "Horror" },
  { hue: 110, label: "Fantasy" },
  { hue: 0, label: "Classic" },
  { hue: 240, label: "Animation" },
];

export function LoginForm({ callbackUrl, authError }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(authError ?? null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setIsLoading(false);

    if (result?.error) {
      setError("Sorry, we can't find an account with this email and password.");
      return;
    }

    window.location.href = result?.url ?? callbackUrl;
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[var(--nf-canvas)]">
      {/* Poster collage backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-2 p-2 opacity-50 sm:grid-cols-6"
      >
        {COLLAGE_POSTERS.map((poster, idx) => (
          <div
            key={idx}
            className="aspect-[2/3] rounded-[4px]"
            style={{
              background: `linear-gradient(135deg, hsl(${poster.hue} 60% 25%) 0%, hsl(${poster.hue} 70% 12%) 100%)`,
            }}
          />
        ))}
      </div>
      {/* Heavy scrim over backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[var(--nf-canvas)]/85"
      />

      {/* Top bar: wordmark + theme toggle */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-12">
        <Link href="/login" className="select-none">
          <span className="text-[28px] font-bold tracking-tight text-[var(--color-nf-red)]">
            MOVIEFLIX
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Form card */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[440px] rounded-[8px] bg-[var(--nf-elevated)]/95 px-8 py-12 shadow-[0_2px_24px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:px-14 sm:py-14"
        >
          <h1 className="mb-7 text-[32px] font-bold text-[var(--nf-text)]">
            Sign In
          </h1>

          <div className="grid gap-4">
            <div className="nf-float-label">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                autoComplete="email"
              />
              <label htmlFor="email">Email</label>
            </div>

            <div className="nf-float-label">
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                autoComplete="current-password"
              />
              <label htmlFor="password">Password</label>
            </div>
          </div>

          {error ? (
            <div className="mt-4 rounded-[4px] bg-[#e87c03]/20 px-3 py-2 text-[13px] text-[#e87c03]">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-6 h-12 w-full rounded-[4px] bg-[var(--color-nf-red)] text-[16px] font-medium text-white transition hover:bg-[var(--color-nf-red-deep)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>

          <p className="mt-10 text-[14px] text-[var(--nf-text-mid)]">
            Demo accounts are seeded from the README. Use the manager account
            to access delete permissions.
          </p>
        </form>
      </div>

      <footer className="relative z-10 px-6 py-5 text-center text-[12px] text-[var(--nf-text-mid)] sm:px-12">
        Movie Management - Technical Exam Build
      </footer>
    </main>
  );
}
