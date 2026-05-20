"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/ThemeProvider";

type TopNavProps = {
  user: { name?: string | null; email?: string | null; role: string };
  active?: "home" | "manage";
};

export function TopNav({ user, active = "home" }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initial =
    (user.name ?? user.email ?? "?").trim().charAt(0).toUpperCase() || "?";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-[68px] transition-colors duration-200 ${
        scrolled
          ? "bg-[var(--nf-header)]"
          : "bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <nav className="flex h-full items-center justify-between px-6 sm:px-12">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-[22px] font-bold tracking-tight text-[var(--color-nf-red)]"
          >
            MOVIEFLIX
          </Link>
          <ul className="hidden items-center gap-5 text-[14px] md:flex">
            <li>
              <Link
                href="/"
                className={`transition ${
                  active === "home"
                    ? "font-medium text-[var(--nf-text)]"
                    : "text-[var(--nf-text-soft)] hover:text-[var(--nf-text)]"
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/manage"
                className={`transition ${
                  active === "manage"
                    ? "font-medium text-[var(--nf-text)]"
                    : "text-[var(--nf-text-soft)] hover:text-[var(--nf-text)]"
                }`}
              >
                Manage Library
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-9 items-center gap-2 rounded-[4px] px-1 py-1 transition hover:bg-[var(--nf-secondary-bg-hover)]"
              aria-label="Profile menu"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[var(--color-nf-red)] text-[14px] font-bold text-white">
                {initial}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className={`text-[var(--nf-text)] transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {menuOpen ? (
              <div
                className="absolute right-0 top-[calc(100%+8px)] w-[240px] rounded-[4px] border border-[var(--nf-border)] bg-[var(--nf-elevated)] py-2 shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                onMouseLeave={() => setMenuOpen(false)}
              >
                <div className="px-4 py-3">
                  <p className="text-[14px] font-medium text-[var(--nf-text)]">
                    {user.name ?? user.email}
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--nf-text-mid)]">
                    {user.role} access
                  </p>
                </div>
                <div className="my-1 border-t border-[var(--nf-border)]" />
                <Link
                  href="/manage"
                  className="block px-4 py-2 text-[14px] text-[var(--nf-text-soft)] hover:text-[var(--nf-text)]"
                >
                  Manage Library
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="w-full px-4 py-2 text-left text-[14px] text-[var(--nf-text-soft)] hover:text-[var(--nf-text)]"
                >
                  Sign out of MovieFlix
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </nav>
    </header>
  );
}
