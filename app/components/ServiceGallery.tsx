"use client";
import { useState } from "react";
import Lightbox from "./Lightbox";

export default function ServiceGallery({ images }: { images: string[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  function openAt(i: number) {
    setIndex(i);
    setOpen(true);
  }

  return (
    <div>
      <div className="service-gallery">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            onClick={() => openAt(i)}
            loading="lazy"
          />
        ))}
      </div>

      {open ? (
        <Lightbox images={images} index={index} setIndex={setIndex} onClose={() => setOpen(false)} />
      ) : null}
    </div>
  );
}
