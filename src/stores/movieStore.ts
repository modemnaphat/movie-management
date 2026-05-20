import { flow, types } from "mobx-state-tree";

import { RATINGS, type MoviePayload, type MovieRating } from "@/lib/validation";

const MovieModel = types.model("Movie", {
  id: types.identifier,
  title: types.string,
  yearReleased: types.number,
  rating: types.enumeration("Rating", [...RATINGS]),
  imageUrl: types.maybeNull(types.string),
  createdAt: types.string,
  updatedAt: types.string,
});

async function parseResponse(response: Response) {
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.error ?? "Something went wrong.");
  }

  return body;
}

export const MovieStore = types
  .model("MovieStore", {
    movies: types.array(MovieModel),
    isLoading: false,
    isSaving: false,
    error: types.maybeNull(types.string),
  })
  .actions((self) => ({
    clearError() {
      self.error = null;
    },
    fetchMovies: flow(function* fetchMovies() {
      self.isLoading = true;
      self.error = null;

      try {
        const response: Response = yield fetch("/api/movies");
        const body: { movies: MovieSnapshot[] } = yield parseResponse(response);
        self.movies.replace(body.movies);
      } catch (error) {
        self.error =
          error instanceof Error ? error.message : "Unable to load movies.";
      } finally {
        self.isLoading = false;
      }
    }),
    saveMovie: flow(function* saveMovie(payload: MoviePayload, id?: string) {
      self.isSaving = true;
      self.error = null;

      try {
        const response: Response = yield fetch(id ? `/api/movies/${id}` : "/api/movies", {
          method: id ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const body: { movie: MovieSnapshot } = yield parseResponse(response);

        const index = self.movies.findIndex((movie) => movie.id === body.movie.id);
        if (index >= 0) {
          self.movies[index] = body.movie;
        } else {
          self.movies.unshift(body.movie);
        }
      } catch (error) {
        self.error =
          error instanceof Error ? error.message : "Unable to save movie.";
        throw error;
      } finally {
        self.isSaving = false;
      }
    }),
    deleteMovie: flow(function* deleteMovie(id: string) {
      self.isSaving = true;
      self.error = null;

      try {
        const response: Response = yield fetch(`/api/movies/${id}`, {
          method: "DELETE",
        });
        yield parseResponse(response);
        self.movies.replace(self.movies.filter((movie) => movie.id !== id));
      } catch (error) {
        self.error =
          error instanceof Error ? error.message : "Unable to delete movie.";
        throw error;
      } finally {
        self.isSaving = false;
      }
    }),
  }));

export function createMovieStore() {
  return MovieStore.create({
    movies: [],
    isLoading: false,
    isSaving: false,
    error: null,
  });
}

export type MovieSnapshot = {
  id: string;
  title: string;
  yearReleased: number;
  rating: MovieRating;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
};
