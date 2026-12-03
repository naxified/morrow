"use client";

import { useEffect } from "react";
import { Icon } from "@/components/shared/Icon";

export function VideoModal({ src, poster, label, onClose }: { src: string; poster: string; label: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="vm" role="dialog" aria-modal="true" aria-label={label}>
      <div className="vm-bg" onClick={onClose} />
      <div className="vm-box">
        <video src={src} poster={poster} controls autoPlay playsInline />
        <button className="vm-x" aria-label="Close video" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
    </div>
  );
}
