"use client";

import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";

import { PosterImage } from "@/components/PosterImage";
import { RATINGS, type MoviePayload } from "@/lib/validation";
import type { MovieSnapshot } from "@/stores/movieStore";

type MovieFormProps = {
  selectedMovie: MovieSnapshot | null;
  isSaving: boolean;
  onSubmit: (payload: MoviePayload) => Promise<void>;
  onCancel: () => void;
};

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

function getInitialForm(selectedMovie: MovieSnapshot | null): MoviePayload {
  if (!selectedMovie) {
    return {
      title: "",
      yearReleased: new Date().getFullYear(),
      rating: "PG",
      imageUrl: null,
    };
  }

  return {
    title: selectedMovie.title,
    yearReleased: selectedMovie.yearReleased,
    rating: selectedMovie.rating as MoviePayload["rating"],
    imageUrl: selectedMovie.imageUrl,
  };
}

export function MovieForm({
  selectedMovie,
  isSaving,
  onSubmit,
  onCancel,
}: MovieFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<MoviePayload>(() =>
    getInitialForm(selectedMovie),
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    selectedMovie?.imageUrl ?? null,
  );
  const [isUploading, setIsUploading] = useState(false);
  const previewObjectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewObjectUrlRef.current) {
        URL.revokeObjectURL(previewObjectUrlRef.current);
      }
    };
  }, []);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setFormError("Only JPG, PNG, WebP, and GIF images are allowed.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setFormError("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    if (previewObjectUrlRef.current) {
      URL.revokeObjectURL(previewObjectUrlRef.current);
    }

    const objectUrl = URL.createObjectURL(file);
    previewObjectUrlRef.current = objectUrl;
    setImageFile(file);
    setPreviewUrl(objectUrl);
    setFormError(null);
  }

  async function uploadImage() {
    if (!imageFile) return form.imageUrl?.trim() || null;

    const uploadFormData = new FormData();
    uploadFormData.append("file", imageFile);

    const response = await fetch("/api/uploads", {
      method: "POST",
      body: uploadFormData,
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(body.error ?? "Unable to upload image.");
    }
    return body.imageUrl as string;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!form.title.trim()) {
      setFormError("Movie title is required.");
      return;
    }

    try {
      setIsUploading(true);
      const imageUrl = await uploadImage();
      await onSubmit({
        ...form,
        title: form.title.trim(),
        imageUrl,
      });
      router.push("/");
      router.refresh();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to save movie.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  function removeImage() {
    if (previewObjectUrlRef.current) {
      URL.revokeObjectURL(previewObjectUrlRef.current);
      previewObjectUrlRef.current = null;
    }
    setImageFile(null);
    setPreviewUrl(null);
    setForm({ ...form, imageUrl: null });
  }

  const submitLabel = isUploading
    ? "Uploading..."
    : isSaving
      ? "Saving..."
      : selectedMovie
        ? "Save changes"
        : "Add to library";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]"
    >
      {/* Left: poster preview */}
      <div className="space-y-3">
        <div className="overflow-hidden rounded-[4px] bg-[var(--nf-elevated)] shadow-[0_12px_24px_rgba(0,0,0,0.4)]">
          <PosterImage
            title={form.title || "Untitled"}
            imageUrl={previewUrl}
            aspect="16/9"
          />
        </div>

        <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[var(--nf-input-border)] bg-[var(--nf-secondary-bg)] px-4 text-[14px] font-medium text-[var(--nf-text)] transition hover:bg-[var(--nf-secondary-bg-hover)]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
          {previewUrl ? "Replace poster" : "Upload poster"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        {previewUrl ? (
          <button
            type="button"
            onClick={removeImage}
            className="h-10 w-full rounded-[4px] border border-[var(--nf-input-border)] bg-transparent text-[13px] font-medium text-[var(--nf-text-soft)] transition hover:text-[var(--color-nf-red)]"
          >
            Remove image
          </button>
        ) : null}
      </div>

      {/* Right: fields */}
      <div className="space-y-5">
        <div className="nf-float-label">
          <input
            id="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            maxLength={120}
            placeholder=" "
          />
          <label htmlFor="title">Movie title</label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="nf-float-label">
            <input
              id="year"
              type="number"
              value={form.yearReleased}
              onChange={(e) =>
                setForm({ ...form, yearReleased: Number(e.target.value) })
              }
              min={1888}
              max={new Date().getFullYear() + 1}
              placeholder=" "
            />
            <label htmlFor="year">Year released</label>
          </div>

          <div>
            <label
              htmlFor="rating"
              className="mb-1 block text-[12px] text-[var(--nf-text-mid)]"
            >
              Maturity rating
            </label>
            <select
              id="rating"
              value={form.rating}
              onChange={(e) =>
                setForm({
                  ...form,
                  rating: e.target.value as MoviePayload["rating"],
                })
              }
              className="h-[54px] w-full rounded-[4px] border border-[var(--nf-input-border)] bg-[var(--nf-input-bg)] px-4 text-[16px] text-[var(--nf-text)] outline-none transition focus:border-[var(--nf-text)]"
            >
              {RATINGS.map((rating) => (
                <option key={rating} value={rating}>
                  {rating}
                </option>
              ))}
            </select>
          </div>
        </div>

        {formError ? (
          <div className="rounded-[4px] bg-[#e87c03]/20 px-3 py-2 text-[13px] text-[#e87c03]">
            {formError}
          </div>
        ) : null}

        <div className="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onCancel}
            className="h-12 rounded-[4px] border border-[var(--nf-input-border)] bg-transparent px-8 text-[15px] font-medium text-[var(--nf-text)] transition hover:bg-[var(--nf-secondary-bg-hover)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving || isUploading}
            className="h-12 rounded-[4px] bg-white px-8 text-[15px] font-medium text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
