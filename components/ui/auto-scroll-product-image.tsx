'use client';

import React, { useEffect, useMemo, useState } from 'react';

interface AutoScrollProductImageProps {
  images?: string[];
  fallbackUrl: string;
  alt: string;
  showDots?: boolean;
  intervalMs?: number;
}

export function AutoScrollProductImage({
  images,
  fallbackUrl,
  alt,
  showDots = true,
  intervalMs = 2800,
}: AutoScrollProductImageProps) {
  const gallery = useMemo(() => {
    const cleaned = (images || []).map((u) => String(u || '').trim()).filter(Boolean);
    if (cleaned.length > 0) return Array.from(new Set(cleaned));
    return fallbackUrl ? [fallbackUrl] : ['/images/gyro_with_fries.jpg'];
  }, [images, fallbackUrl]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    if (gallery.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % gallery.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [gallery, intervalMs]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-100">
      {gallery.map((src, idx) => (
        <img
          key={`${src.slice(0, 40)}-${idx}`}
          src={src}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      {showDots && gallery.length > 1 && (
        <div className="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none z-10">
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm">
            {gallery.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-3.5 bg-amber-400' : 'w-1.5 bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
