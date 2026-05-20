"use client";

import { useRouter } from "next/navigation";

import { PosterImage } from "@/components/PosterImage";
import { canDeleteMovie, type UserRole } from "@/lib/roles";
import type { MovieSnapshot } from "@/stores/movieStore";

type MovieCardProps = {
  movie: MovieSnapshot;
  role: UserRole;
  onDelete?: (movie: MovieSnapshot) => void;
};

export function MovieCard({ movie, role, onDelete }: MovieCardProps) {
  const router = useRouter();

  return (
    <div className="nf-card group relative w-full overflow-hidden rounded-[4px] bg-[var(--nf-elevated)]">
      <PosterImage
        title={movie.title}
        imageUrl={movie.imageUrl}
        aspect="16/9"
        className="w-full"
      />

      {/* Metadata panel — fades in on hover */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="p-3">
          <h3 className="line-clamp-1 text-[15px] font-bold text-white">
            {movie.title}
          </h3>

          <div className="mt-1 flex items-center gap-2 text-[12px]">
            <span className="border border-white/40 px-1 text-[10px] font-medium text-white">
              {movie.rating}
            </span>
            <span className="text-white/80">{movie.yearReleased}</span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push(`/movies/${movie.id}/edit`)}
              className="flex h-7 cursor-pointer items-center gap-1 rounded-[4px] bg-white px-3 text-[12px] font-medium text-black transition hover:bg-white/80"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              Edit
            </button>
            {onDelete && canDeleteMovie(role) ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(movie);
                }}
                aria-label="Delete movie"
                className="ml-auto flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-white/50 text-white transition hover:border-[var(--color-nf-red)] hover:text-[var(--color-nf-red)]"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* "N" original-content badge for movies updated recently */}
      {isRecent(movie.updatedAt) ? (
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-[2px] bg-[var(--color-nf-red)] px-1.5 py-0.5">
          <span className="text-[10px] font-bold text-white">NEW</span>
        </div>
      ) : null}
    </div>
  );
}

function isRecent(iso: string) {
  const updated = new Date(iso).getTime();
  const sevenDays = 7 * 24 * 60 * 60 * 1000;
  return Date.now() - updated < sevenDays;
}
