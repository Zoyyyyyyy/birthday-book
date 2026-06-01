"use client";

import { forwardRef } from "react";
import Image from "next/image";

const FlipbookPage = forwardRef(function FlipbookPage(
  { src, alt, priority = false },
  ref,
) {
  return (
    <div ref={ref} className="flipbook-page" data-density="hard">
      <div className="flipbook-page__surface">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 92vw, 45vw"
          className="flipbook-page__image"
          draggable={false}
        />
        <div className="flipbook-page__edge" aria-hidden="true" />
        <div className="flipbook-page__sheen" aria-hidden="true" />
      </div>
    </div>
  );
});

export default FlipbookPage;
