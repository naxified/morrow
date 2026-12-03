"use client";

import { useState, type MouseEvent } from "react";
import { isMorphArrival } from "@/components/shared/Motion/morph";
import { Icon } from "@/components/shared/Icon";
import type { GalleryImage } from "./productHelpers";

/** Thumbnails beside a large image you can click to zoom and pan with the mouse. */
export function Gallery({ images }: { images: GalleryImage[] }) {
  const [i, setI] = useState(0);
  // Arriving by a card morph, the photo is already flying into place, so it skips its own unmask.
  const [morphed] = useState(isMorphArrival);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const n = images.length;
  const main = images[i];

  const show = (k: number) => {
    setI((k + n) % n);
    setZoom(false);
  };

  const onMainClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    setZoom((z) => !z);
  };

  const pan = (e: MouseEvent<HTMLDivElement>) => {
    if (!zoom) return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${Math.round(((e.clientX - r.left) / r.width) * 100)}% ${Math.round(((e.clientY - r.top) / r.height) * 100)}%`);
  };

  return (
    <div className="gallery">
      <div className="thumbs" role="tablist" aria-label="Product images">
        {images.map((g, k) => (
          <button
            key={g.src}
            role="tab"
            className={k === i ? "on" : ""}
            aria-selected={k === i}
            aria-label={`Show image ${k + 1}: ${g.label}`}
            onClick={() => show(k)}
          >
            <img src={g.src} alt="" style={{ objectFit: g.fit, background: g.bg, padding: g.fit === "contain" ? "10%" : 0 }} />
          </button>
        ))}
      </div>
      <div
        className={["main-img", zoom && "zoom", morphed && "vt-in"].filter(Boolean).join(" ")}
        onClick={onMainClick}
        onMouseMove={pan}
        onMouseLeave={() => setZoom(false)}
        role="img"
        aria-label={main.label}
      >
        <img
          key={i}
          src={main.src}
          alt={main.label}
          style={{ objectFit: main.fit, background: main.bg, padding: main.fit === "contain" ? "12%" : 0, transformOrigin: origin }}
        />
        <span className="count">
          {i + 1} / {n}
        </span>
        <span className="zoom-hint">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
          </svg>
          {zoom ? "Click to zoom out" : "Click to zoom"}
        </span>
        <div className="nav2">
          <button aria-label="Previous image" onClick={() => show(i - 1)}>
            <Icon name="arrowLeft" small />
          </button>
          <button aria-label="Next image" onClick={() => show(i + 1)}>
            <Icon name="arrowRight" small />
          </button>
        </div>
      </div>
    </div>
  );
}
