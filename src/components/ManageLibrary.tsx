"use client";

import { observer } from "mobx-react-lite";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { ConfirmDialog } from "@/components/ConfirmDialog";
import { PosterImage } from "@/components/PosterImage";
import { TopNav } from "@/components/TopNav";
import { canDeleteMovie, type UserRole } from "@/lib/roles";
import { RATINGS } from "@/lib/validation";
import { createMovieStore, type MovieSnapshot } from "@/stores/movieStore";

type ManageLibraryProps = {
  user: { name?: string | null; email?: string | null; role: UserRole };
};

type Filter = "ALL" | (typeof RATINGS)[number];

export const ManageLibrary = observer(function ManageLibrary({
  user,
}: ManageLibraryProps) {
  const store = useMemo(() => createMovieStore(), []);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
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

  const filtered = movies.filter((m) => {
    if (filter !== "ALL" && m.rating !== filter) return false;
    if (search && !m.title.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    await store.deleteMovie(pendingDelete.id);
    setPendingDelete(null);
  }

  return (
    <div className="min-h-screen bg-[var(--nf-canvas)] text-[var(--nf-text)]">
      <TopNav user={user} active="manage" />

      <main className="px-6 pb-24 pt-[100px] sm:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[32px] font-bold text-[var(--nf-text)] sm:text-[40px]">
                Manage Library
              </h1>
              <p className="mt-2 text-[14px] text-[var(--nf-text-mid)]">
                {movies.length} title{movies.length === 1 ? "" : "s"} in your
                library. Signed in as {user.email} ({user.role}).
              </p>
            </div>

            <Link
              href="/movies/new"
              className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-white px-6 text-[14px] font-medium text-black transition hover:bg-white/80"
            >
              <svg
                width="16"
                height="16"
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

          {/* Filters */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:max-w-[320px]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--nf-text-mid)]"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search titles"
                className="h-10 w-full rounded-[4px] border border-[var(--nf-input-border)] bg-[var(--nf-input-bg)] pl-9 pr-3 text-[14px] text-[var(--nf-text)] outline-none focus:border-[var(--nf-text)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {(["ALL", ...RATINGS] as Filter[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFilter(opt)}
                  className={`h-9 rounded-[4px] px-3 text-[13px] font-medium transition ${
                    filter === opt
                      ? "bg-white text-black"
                      : "border border-[var(--nf-input-border)] bg-transparent text-[var(--nf-text-soft)] hover:bg-[var(--nf-secondary-bg-hover)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {store.error ? (
            <div className="mb-6 rounded-[4px] border border-[var(--color-nf-red)]/40 bg-[var(--color-nf-red)]/10 px-4 py-3 text-[14px] text-[var(--color-nf-red)]">
              {store.error}
            </div>
          ) : null}

          {filtered.length === 0 ? (
            <EmptyState
              hasFilters={search.length > 0 || filter !== "ALL"}
              loading={store.isLoading}
            />
          ) : (
            <div className="overflow-hidden rounded-[4px] border border-[var(--nf-border)] bg-[var(--nf-elevated)]">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[var(--nf-card)] text-[12px] uppercase tracking-wider text-[var(--nf-text-mid)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Poster</th>
                    <th className="px-4 py-3 font-medium">Title</th>
                    <th className="px-4 py-3 font-medium">Year</th>
                    <th className="px-4 py-3 font-medium">Rating</th>
                    <th className="px-4 py-3 font-medium">Updated</th>
                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--nf-border)] text-[14px]">
                  {filtered.map((movie) => (
                    <tr
                      key={movie.id}
                      className="transition hover:bg-[var(--nf-card)]/40"
                    >
                      <td className="px-4 py-3">
                        <PosterImage
                          title={movie.title}
                          imageUrl={movie.imageUrl}
                          aspect="16/9"
                          className="w-[88px] rounded-[4px]"
                        />
                      </td>
                      <td className="px-4 py-3 font-medium text-[var(--nf-text)]">
                        {movie.title}
                      </td>
                      <td className="px-4 py-3 text-[var(--nf-text-soft)]">
                        {movie.yearReleased}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block border border-[var(--nf-text-mid)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--nf-text-soft)]">
                          {movie.rating}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[var(--nf-text-mid)]">
                        {new Date(movie.updatedAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/movies/${movie.id}/edit`}
                            className="inline-flex h-8 items-center rounded-[4px] border border-[var(--nf-input-border)] px-3 text-[12px] font-medium text-[var(--nf-text-soft)] transition hover:border-[var(--nf-text)] hover:text-[var(--nf-text)]"
                          >
                            Edit
                          </Link>
                          {canDeleteMovie(user.role) ? (
                            <button
                              type="button"
                              onClick={() => setPendingDelete(movie)}
                              className="inline-flex h-8 items-center rounded-[4px] border border-[var(--color-nf-red)]/40 px-3 text-[12px] font-medium text-[var(--color-nf-red)] transition hover:bg-[var(--color-nf-red)]/10"
                            >
                              Delete
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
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

function EmptyState({
  hasFilters,
  loading,
}: {
  hasFilters: boolean;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="rounded-[4px] border border-[var(--nf-border)] bg-[var(--nf-elevated)] p-10 text-center">
        <p className="text-[14px] text-[var(--nf-text-mid)]">Loading library...</p>
      </div>
    );
  }

  return (
    <div className="rounded-[4px] border border-dashed border-[var(--nf-border)] bg-[var(--nf-elevated)] p-12 text-center">
      <h2 className="text-[18px] font-medium text-[var(--nf-text)]">
        {hasFilters ? "No matches" : "Your library is empty"}
      </h2>
      <p className="mt-2 text-[14px] text-[var(--nf-text-mid)]">
        {hasFilters
          ? "Try clearing the search or filters."
          : "Add the first movie to your library."}
      </p>
      {!hasFilters ? (
        <Link
          href="/movies/new"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-medium text-black transition hover:bg-white/80"
        >
          Add your first movie
        </Link>
      ) : null}
    </div>
  );
}
