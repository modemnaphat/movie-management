"use client";

import { observer } from "mobx-react-lite";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ConfirmDialog } from "@/components/ConfirmDialog";
import { MovieForm } from "@/components/MovieForm";
import { TopNav } from "@/components/TopNav";
import { canDeleteMovie, type UserRole } from "@/lib/roles";
import type { MoviePayload } from "@/lib/validation";
import { createMovieStore, type MovieSnapshot } from "@/stores/movieStore";

type MovieFormPageProps = {
  user: { name?: string | null; email?: string | null; role: UserRole };
  movieId?: string;
  initialMovie?: MovieSnapshot | null;
};

export const MovieFormPage = observer(function MovieFormPage({
  user,
  movieId,
  initialMovie,
}: MovieFormPageProps) {
  const router = useRouter();
  const store = useMemo(() => createMovieStore(), []);
  const [selected, setSelected] = useState<MovieSnapshot | null>(
    initialMovie ?? null,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    store.fetchMovies();
  }, [store]);

  useEffect(() => {
    if (!movieId) return;
    const fromStore = store.movies.find((m) => m.id === movieId);
    if (fromStore) {
      setSelected({
        id: fromStore.id,
        title: fromStore.title,
        yearReleased: fromStore.yearReleased,
        rating: fromStore.rating,
        imageUrl: fromStore.imageUrl,
        createdAt: fromStore.createdAt,
        updatedAt: fromStore.updatedAt,
      } as MovieSnapshot);
    }
  }, [movieId, store.movies]);

  async function handleSubmit(payload: MoviePayload) {
    await store.saveMovie(payload, selected?.id);
  }

  async function handleConfirmDelete() {
    if (!selected) return;
    await store.deleteMovie(selected.id);
    router.push("/");
    router.refresh();
  }

  const isEditing = Boolean(movieId);

  return (
    <div className="min-h-screen bg-[var(--nf-canvas)] text-[var(--nf-text)]">
      <TopNav user={user} active="manage" />

      <main className="px-6 pb-24 pt-[100px] sm:px-12">
        <div className="mx-auto max-w-[1100px]">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-[13px] text-[var(--nf-text-mid)]">
            <Link
              href="/"
              className="transition hover:text-[var(--nf-text)]"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--nf-text)]">
              {isEditing ? "Edit movie" : "Add movie"}
            </span>
          </nav>

          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-[32px] font-bold text-[var(--nf-text)] sm:text-[40px]">
                {isEditing ? selected?.title || "Edit movie" : "Add new movie"}
              </h1>
              <p className="mt-2 text-[14px] text-[var(--nf-text-mid)]">
                {isEditing
                  ? "Update poster, year, rating, or title. Changes save to your library immediately."
                  : "Add a new title to your movie library. Upload a poster up to 5 MB."}
              </p>
            </div>

            {isEditing && canDeleteMovie(user.role) ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[var(--color-nf-red)]/40 bg-transparent px-4 text-[13px] font-medium text-[var(--color-nf-red)] transition hover:bg-[var(--color-nf-red)]/10"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" />
                </svg>
                Delete
              </button>
            ) : null}
          </div>

          {store.error ? (
            <div className="mb-6 rounded-[4px] border border-[var(--color-nf-red)]/40 bg-[var(--color-nf-red)]/10 px-4 py-3 text-[14px] text-[var(--color-nf-red)]">
              {store.error}
            </div>
          ) : null}

          <MovieForm
            key={selected?.id ?? "new"}
            selectedMovie={selected}
            isSaving={store.isSaving}
            onSubmit={handleSubmit}
            onCancel={() => router.push("/")}
          />
        </div>
      </main>

      <ConfirmDialog
        open={confirmDelete}
        destructive
        busy={store.isSaving}
        title={`Delete "${selected?.title ?? ""}"?`}
        description="This title will be removed from your library permanently. This action cannot be undone."
        confirmLabel="Delete forever"
        cancelLabel="Keep movie"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
});
