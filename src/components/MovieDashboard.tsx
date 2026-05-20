"use client";

import { observer } from "mobx-react-lite";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { ConfirmDialog } from "@/components/ConfirmDialog";
import { MovieCard } from "@/components/MovieCard";
import { MovieCarousel } from "@/components/MovieCarousel";
import { TopNav } from "@/components/TopNav";
import type { UserRole } from "@/lib/roles";
import { RATINGS, type MovieRating } from "@/lib/validation";
import { createMovieStore, type MovieSnapshot } from "@/stores/movieStore";

type MovieDashboardProps = {
  user: {
    name?: string | null;
    email?: string | null;
    role: UserRole;
  };
};

const RATING_LABELS: Record<MovieRating, string> = {
  G: "Rated G - General Audiences",
  PG: "Rated PG - Parental Guidance",
  M: "Rated M - Mature",
  MA: "Rated MA - Mature Accompanied",
  R: "Rated R - Restricted",
};

const RATING_DESCRIPTIONS: Record<MovieRating, string> = {
  G: "Suitable for everyone",
  PG: "Some material may not suit children",
  M: "Recommended for mature audiences",
  MA: "Restricted to mature audiences",
  R: "Restricted - adults only",
};

export const MovieDashboard = observer(function MovieDashboard({
  user,
}: MovieDashboardProps) {
  const store = useMemo(() => createMovieStore(), []);
  const [pendingDelete, setPendingDelete] = useState<MovieSnapshot | null>(
    null,
  );

  useEffect(() => {
    store.fetchMovies();
  }, [store]);

  const movies = store.movies.map(
    (m): MovieSnapshot => ({
      id: m.id,
      title: m.title,
      yearReleased: m.yearReleased,
      rating: m.rating,
      imageUrl: m.imageUrl,
      createdAt: m.createdAt,
      updatedAt: m.updatedAt,
    }),
  );

  // Carousel: most recently updated (up to 6)
  const featured = movies.slice(0, 6);

  const byRating = RATINGS.map((rating) => ({
    rating,
    label: RATING_LABELS[rating],
    description: RATING_DESCRIPTIONS[rating],
    movies: movies.filter((m) => m.rating === rating),
  }));

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    await store.deleteMovie(pendingDelete.id);
    setPendingDelete(null);
  }

  return (
    <div className="min-h-screen bg-[var(--nf-canvas)] text-[var(--nf-text)]">
      <TopNav user={user} active="home" />

      <main className="pb-24">
        <div className="group/carousel relative">
          <MovieCarousel movies={featured} />
        </div>

        {store.error ? (
          <div className="mx-auto mt-6 max-w-[600px] rounded-[4px] border border-[var(--color-nf-red)]/40 bg-[var(--color-nf-red)]/10 px-4 py-3 text-[14px] text-[var(--color-nf-red)]">
            {store.error}
          </div>
        ) : null}

        {/* Toolbar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 px-6 sm:px-12">
          <div>
            <h2 className="text-[24px] font-bold text-[var(--nf-text)] sm:text-[28px]">
              Browse by Rating
            </h2>
            <p className="mt-1 text-[13px] text-[var(--nf-text-mid)]">
              {movies.length} title{movies.length === 1 ? "" : "s"} grouped by
              maturity rating.
            </p>
          </div>
          <Link
            href="/movies/new"
            className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-medium text-black transition hover:bg-white/80"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Movie
          </Link>
        </div>

        {store.isLoading && !movies.length ? (
          <SkeletonGrid />
        ) : (
          <div className="mt-8 space-y-12 px-6 sm:px-12">
            {byRating.map((section) => (
              <RatingSection
                key={section.rating}
                rating={section.rating}
                label={section.label}
                description={section.description}
                movies={section.movies}
                role={user.role}
                onDelete={setPendingDelete}
              />
            ))}
          </div>
        )}
      </main>

      <ConfirmDialog
        open={!!pendingDelete}
        destructive
        busy={store.isSaving}
        title={`Delete "${pendingDelete?.title ?? ""}"?`}
        description="This title will be removed from your library permanently. This action cannot be undone."
        confirmLabel="Delete forever"
        cancelLabel="Keep movie"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
});

type RatingSectionProps = {
  rating: MovieRating;
  label: string;
  description: string;
  movies: MovieSnapshot[];
  role: UserRole;
  onDelete: (movie: MovieSnapshot) => void;
};

function RatingSection({
  label,
  description,
  movies,
  role,
  onDelete,
  rating,
}: RatingSectionProps) {
  if (!movies.length) {
    return (
      <section>
        <header className="mb-3 flex items-baseline gap-3">
          <h3 className="text-[18px] font-medium text-[var(--nf-text)]">
            {label}
          </h3>
          <span className="text-[12px] text-[var(--nf-text-dim)]">empty</span>
        </header>
        <div className="rounded-[4px] border border-dashed border-[var(--nf-border)] bg-[var(--nf-elevated)]/40 px-6 py-8 text-center">
          <p className="text-[13px] text-[var(--nf-text-mid)]">
            No titles rated {rating} yet.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <header className="mb-3 flex items-baseline gap-3">
        <h3 className="text-[18px] font-medium text-[var(--nf-text)] sm:text-[20px]">
          {label}
        </h3>
        <span className="text-[12px] text-[var(--nf-text-mid)]">
          {movies.length} title{movies.length === 1 ? "" : "s"}
        </span>
        <span className="hidden text-[12px] text-[var(--nf-text-dim)] sm:inline">
          - {description}
        </span>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            role={role}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}

function SkeletonGrid() {
  return (
    <div className="mt-8 space-y-12 px-6 sm:px-12">
      {[0, 1, 2].map((row) => (
        <div key={row}>
          <div className="nf-skeleton mb-3 h-5 w-48 rounded-[4px]" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="nf-skeleton aspect-video rounded-[4px]"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
