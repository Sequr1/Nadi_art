import { useCallback, useEffect, useRef, useState, type PointerEvent, type WheelEvent } from 'react';

type Props = {
  src: string;
  alt: string;
  title?: string;
  onClose: () => void;
};

export default function ArtworkLightbox({ src, alt, title, onClose }: Props) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const frame = useRef<HTMLDivElement>(null);

  const reset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new Event('nadi:lightbox-open'));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '0') reset();
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(4, s + 0.25));
      if (e.key === '-') setScale((s) => Math.max(1, s - 0.25));
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prev;
      window.dispatchEvent(new Event('nadi:lightbox-close'));
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, reset]);

  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.12 : 0.12;
    setScale((s) => {
      const next = Math.min(4, Math.max(1, s + delta));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setOffset({
      x: drag.current.ox + (e.clientX - drag.current.x),
      y: drag.current.oy + (e.clientY - drag.current.y),
    });
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 animate-[fade-in_0.25s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-label={title || alt}
    >
      <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between gap-4 px-5 md:px-8 py-4 bg-gradient-to-b from-black/70 to-transparent">
        <div className="min-w-0">
          {title && <p className="font-serif text-lg md:text-xl text-text truncate">{title}</p>}
          <p className="text-xs text-muted tracking-wide mt-0.5 hidden sm:block">
            Приблизьте, чтобы рассмотреть фактуру
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="lightbox-btn"
            onClick={() => setScale((s) => Math.max(1, s - 0.25))}
            aria-label="Уменьшить"
          >
            −
          </button>
          <button type="button" className="lightbox-btn tabular-nums min-w-14" onClick={reset}>
            {Math.round(scale * 100)}%
          </button>
          <button
            type="button"
            className="lightbox-btn"
            onClick={() => setScale((s) => Math.min(4, s + 0.25))}
            aria-label="Увеличить"
          >
            +
          </button>
          <button type="button" className="lightbox-btn ml-2" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>
      </div>

      <div
        ref={frame}
        className="absolute inset-0 flex items-center justify-center overflow-hidden cursor-zoom-in touch-none"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={() => {
          if (scale > 1) reset();
          else setScale(2.2);
        }}
        onClick={(e) => {
          if (e.target === frame.current) onClose();
        }}
        style={{ cursor: scale > 1 ? (drag.current ? 'grabbing' : 'grab') : 'zoom-in' }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="max-w-[96vw] max-h-[88vh] object-contain select-none transition-transform duration-150 ease-out will-change-transform"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
          }}
        />
      </div>
    </div>
  );
}
