"use client";

import { useState } from "react";
import { ProductPhoto } from "@/components/media/product-photo";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0] ?? "";

  return (
    <div className="site-gallery">
      <div className="balanced-card-photo balanced-product-photo">
        <ProductPhoto
          src={current}
          alt={alt}
          sizes="(min-width: 768px) 46vw, 92vw"
          priority
        />
      </div>
      {images.length > 1 ? (
        <div className="site-gallery-thumbs">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className="site-gallery-thumb"
              aria-pressed={index === active}
              aria-label={`${alt} ${index + 1}`}
              onClick={() => setActive(index)}
            >
              <ProductPhoto src={src} alt="" sizes="5.5rem" compact />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
