import React, { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export interface LightboxImage {
  src: string;
  alt: string;
}

export interface ImageLightboxProps {
  images: LightboxImage[];
  /** Index of the image to show, or null when the lightbox is closed */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const BUTTON_CLASS =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-[#1A1718] text-on-surface transition-colors duration-200 hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0A0B]';

/**
 * Full-screen viewer for proof images. Shows the image uncropped, traps focus,
 * closes on Escape, navigates with the arrow keys and restores focus on close.
 */
export const ImageLightbox: React.FC<ImageLightboxProps> = ({ images, index, onClose, onNavigate }) => {
  const isOpen = index !== null && index >= 0 && index < images.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const onCloseRef = useRef(onClose);
  const onNavigateRef = useRef(onNavigate);

  onCloseRef.current = onClose;
  onNavigateRef.current = onNavigate;

  // Scroll lock + focus hand-off. Runs only when the viewer opens or closes.
  useEffect(() => {
    if (!isOpen) return;

    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Escape, arrow keys and the Tab focus trap. Re-bound only when the open
  // state changes so navigation never steals focus from a control.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        if (index === null) return;
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        onNavigateRef.current((index + direction + images.length) % images.length);
        return;
      }

      if (event.key !== 'Tab') return;

      // Focus trap: keep Tab cycling inside the viewer.
      const nodes = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? []);
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      const inside = dialogRef.current?.contains(active) ?? false;

      if (event.shiftKey && (!inside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [images.length, index, isOpen]);

  const goTo = useCallback(
    (direction: 1 | -1) => {
      if (index === null) return;
      onNavigate((index + direction + images.length) % images.length);
    },
    [images.length, index, onNavigate],
  );

  if (index === null || index < 0 || index >= images.length) return null;

  const image = images[index];

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch || images.length <= 1) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      goTo(dx < 0 ? 1 : -1);
    }
  };

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-[#0C0A0B]/95 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:p-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <img
        src={image.src}
        alt={image.alt}
        decoding="async"
        className="max-h-[74dvh] w-auto max-w-full rounded-lg border border-outline-variant/60 bg-[#0C0A0B] object-contain"
      />

      {/* Caption & counter bar */}
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 max-w-3xl text-center sm:text-left px-4">
        <p className="font-body text-[14px] text-[#D8D3D0] leading-snug">{image.alt}</p>
        {images.length > 1 && (
          <span className="shrink-0 font-heading text-[12px] font-semibold tabular-nums text-[#FFB2B8] bg-[#49131C]/60 border border-[#5C1A24] px-2.5 py-1 rounded-full">
            {index + 1} / {images.length}
          </span>
        )}
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className={`${BUTTON_CLASS} absolute right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))]`}
      >
        <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
          close
        </span>
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Previous image"
            className={`${BUTTON_CLASS} absolute left-3 top-1/2 -translate-y-1/2 sm:left-6`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Next image"
            className={`${BUTTON_CLASS} absolute right-3 top-1/2 -translate-y-1/2 sm:right-6`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </>
      )}
    </div>,
    document.body,
  );
};
