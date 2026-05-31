"use client";

import { useEffect } from "react";

export default function CustomCursor() {

  useEffect(() => {

    const cursor = document.querySelector(".cursor");
    const ring = document.querySelector(".cursor-ring");

    const moveCursor = (e: MouseEvent) => {

      const x = e.clientX;
      const y = e.clientY;

      if (cursor && ring) {

        (cursor as HTMLElement).style.left = `${x}px`;
        (cursor as HTMLElement).style.top = `${y}px`;

        (ring as HTMLElement).style.left = `${x}px`;
        (ring as HTMLElement).style.top = `${y}px`;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };

  }, []);

  return (
    <>
      <div className="cursor"></div>
      <div className="cursor-ring"></div>
    </>
  );
}
