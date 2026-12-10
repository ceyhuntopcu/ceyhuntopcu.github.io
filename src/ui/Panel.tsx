import { useEffect, useRef, type ReactNode } from "react";

interface PanelProps {
  open: boolean;
  onClose: () => void;
  /** accessible name and visible heading */
  title: string;
  /** handwritten line above the title */
  kicker: string;
  /** paper for reading, cocoa for the corkboard */
  tone?: "paper" | "cocoa";
  children: ReactNode;
}

/** A zoomed-in view of one object, as a modal dialog. */
export function Panel({ open, onClose, title, kicker, tone = "paper", children }: PanelProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const colors = tone === "paper" ? "bg-paper text-ink" : "bg-cocoa text-cream ring-1 ring-line";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={title}
      className={`m-auto max-h-[calc(100dvh-32px)] w-[min(1100px,calc(100%-24px))] overflow-hidden rounded-[28px] p-0 shadow-[0_0_120px_rgb(255_200_130/0.2)] ${colors}`}
    >
      <div className="flex max-h-[calc(100dvh-32px)] flex-col gap-6 overflow-y-auto overscroll-contain px-5 pb-8 pt-5 sm:px-10 sm:pt-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className={`font-hand text-2xl leading-none ${tone === "paper" ? "text-rust" : "text-honey"}`}>{kicker}</p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full px-4 text-sm font-extrabold ${
              tone === "paper" ? "bg-ink text-paper" : "bg-paper text-ink"
            }`}
          >
            ← back to the room
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
