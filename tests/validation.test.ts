import { describe, expect, it } from "vitest";

import { moviePayloadSchema } from "@/lib/validation";

describe("moviePayloadSchema", () => {
  it("accepts a valid movie payload", () => {
    const result = moviePayloadSchema.safeParse({
      title: "Alien",
      yearReleased: 1979,
      rating: "M",
      imageUrl: "https://example.com/alien.jpg",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid ratings", () => {
    const result = moviePayloadSchema.safeParse({
      title: "Alien",
      yearReleased: 1979,
      rating: "X",
    });

    expect(result.success).toBe(false);
  });

  it("rejects blank titles and impossible years", () => {
    const result = moviePayloadSchema.safeParse({
      title: " ",
      yearReleased: 1700,
      rating: "PG",
    });

    expect(result.success).toBe(false);
  });

  it("normalizes blank image URLs to null", () => {
    const result = moviePayloadSchema.parse({
      title: "Alien",
      yearReleased: 1979,
      rating: "M",
      imageUrl: " ",
    });

    expect(result.imageUrl).toBeNull();
  });
});
