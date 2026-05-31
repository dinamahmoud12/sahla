"use client";
import { useEffect, type Dispatch, type SetStateAction } from "react";

export default function Lightbox({ images, index, onClose, setIndex }: {
  images: string[];
  index: number;
  onClose: () => void;
  setIndex: Dispatch<SetStateAction<number>>;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, images.length - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length, onClose, setIndex]);

  if (!images || images.length === 0) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lb-close" onClick={onClose} aria-label="Close">×</button>
        <button
          className="lb-prev"
          onClick={() => setIndex((i) => Math.max(i - 1, 0))}
          aria-label="Previous"
        >
          ‹
        </button>

        <img src={images[index]} alt="" className="lb-img" />

        <button
          className="lb-next"
          onClick={() => setIndex((i) => Math.min(i + 1, images.length - 1))}
          aria-label="Next"
        >
          ›
        </button>
      </div>
    </div>
  );
}
