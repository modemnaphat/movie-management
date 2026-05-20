"use client";

import { useEffect } from "react";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !busy) onCancel();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="nf-modal-backdrop absolute inset-0"
        onClick={busy ? undefined : onCancel}
      />

      <div className="relative z-10 w-full max-w-[440px] rounded-[8px] bg-[var(--nf-elevated)] p-8 shadow-[0_24px_48px_rgba(0,0,0,0.5)]">
        <h2
          id="confirm-title"
          className="text-[22px] font-bold text-[var(--nf-text)]"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--nf-text-soft)]">
            {description}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="h-11 rounded-[4px] border border-[var(--nf-input-border)] bg-transparent px-6 text-[15px] font-medium text-[var(--nf-text)] transition hover:bg-[var(--nf-secondary-bg-hover)] disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className={`h-11 rounded-[4px] px-6 text-[15px] font-medium text-white transition disabled:opacity-60 ${
              destructive
                ? "bg-[var(--color-nf-red)] hover:bg-[var(--color-nf-red-deep)]"
                : "bg-white text-black hover:bg-white/80"
            }`}
          >
            {busy ? "Working..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
