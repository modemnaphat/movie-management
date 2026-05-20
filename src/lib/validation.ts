import { z } from "zod";

export const RATINGS = ["G", "PG", "M", "MA", "R"] as const;
export type MovieRating = (typeof RATINGS)[number];

const MIN_MOVIE_YEAR = 1888;

export const moviePayloadSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Movie title is required.")
    .max(120, "Movie title must be 120 characters or less."),
  yearReleased: z.coerce
    .number()
    .int("Year released must be a whole number.")
    .min(MIN_MOVIE_YEAR, `Year released must be ${MIN_MOVIE_YEAR} or later.`)
    .max(
      new Date().getFullYear() + 1,
      "Year released cannot be more than one year in the future.",
    ),
  rating: z.enum(RATINGS, "Rating must be one of G, PG, M, MA, or R."),
  imageUrl: z.preprocess(
    (value) => {
      if (typeof value !== "string") {
        return value;
      }

      const trimmedValue = value.trim();
      return trimmedValue.length ? trimmedValue : null;
    },
    z
      .string()
      .url("Image URL must be a valid URL.")
      .max(500, "Image URL must be 500 characters or less.")
      .nullable()
      .optional(),
  ),
});

export type MoviePayload = z.infer<typeof moviePayloadSchema>;

export function formatZodError(error: z.ZodError) {
  return error.issues.map((issue) => issue.message).join(" ");
}
