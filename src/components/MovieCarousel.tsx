"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { PosterImage } from "@/components/PosterImage";
import type { MovieSnapshot } from "@/stores/movieStore";

type MovieCarouselProps = {
  movies: MovieSnapshot[];
  intervalMs?: number;
};

export function MovieCarousel({
  movies,
  intervalMs = 6000,
}: MovieCarouselProps) {
  const count = movies.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || count <= 1) return;
    timerRef.current = setTimeout(() => goTo(index + 1), intervalMs);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [index, paused, count, intervalMs, goTo]);

  if (count === 0) {
    return (
      <div className="relative h-[56vw] max-h-[80vh] min-h-[420px] w-full bg-[var(--nf-card)]">
        <div className="absolute inset-0 nf-billboard-fade" />
        <div className="absolute bottom-[18%] left-6 max-w-[36rem] sm:left-12">
          <h1 className="text-[40px] font-bold leading-tight text-[var(--nf-text)] sm:text-[64px]">
            Your library is empty
          </h1>
          <p className="mt-4 text-[16px] text-[var(--nf-text-soft)] sm:text-[18px]">
            Add the first movie to feature it here.
          </p>
          <Link
            href="/movies/new"
            className="mt-6 inline-flex h-12 cursor-pointer items-center gap-2 rounded-[4px] bg-white px-8 text-[16px] font-medium text-black transition hover:bg-white/80"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Movie
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-[56vw] max-h-[80vh] min-h-[420px] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides — only the active slide is mounted as visible */}
      {movies.map((movie, i) => {
        const isActive = i === index;
        return (
          <div
            key={movie.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            <PosterImage
              title={movie.title}
              imageUrl={movie.imageUrl}
              aspect="16/9"
              className="absolute inset-0 h-full w-full"
            />
            <div className="absolute inset-0 nf-billboard-fade" />
            <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-black/75 to-transparent" />

            <div className="absolute bottom-[18%] left-6 max-w-[36rem] sm:left-12">
              <span className="inline-block rounded-[2px] bg-[var(--color-nf-red)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                Featured
              </span>
              <h1 className="mt-3 text-[36px] font-bold leading-[1.1] text-white sm:text-[56px]">
                {movie.title}
              </h1>
              <div className="mt-3 flex items-center gap-3 text-[14px] text-white/90">
                <span>{movie.yearReleased}</span>
                <span className="border border-white/50 px-1.5 py-0.5 text-[11px]">
                  {movie.rating}
                </span>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/movies/${movie.id}/edit`}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-[4px] bg-white px-8 text-[16px] font-medium text-black transition hover:bg-white/80"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Edit Details
                </Link>
                <Link
                  href="/movies/new"
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-[4px] bg-[var(--nf-secondary-bg)] px-8 text-[16px] font-medium text-white transition hover:bg-[var(--nf-secondary-bg-hover)]"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add New
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Prev / Next arrows */}
      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous featured"
            className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white opacity-100 transition hover:bg-black/60 sm:left-6"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next featured"
            className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white opacity-100 transition hover:bg-black/60 sm:right-6"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
            {movies.map((m, i) => (
              <button
                key={m.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${m.title}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-[var(--color-nf-red)]"
                    : "w-4 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

