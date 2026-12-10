"use client";

import { useState } from "react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

interface Img { id: string; url: string; alt_text: string | null; is_primary: boolean }

export default function ProductGallery({ images, name }: { images: Img[]; name: string }) {
  const ordered = [...images].sort((a, b) => Number(b.is_primary) - Number(a.is_primary));
  const [active, setActive] = useState(0);
  const current = ordered[active];

  return (
    <div>
      <div className="aspect-square rounded-3xl bg-slate-100 overflow-hidden relative">
        {current ? (
          <ImageWithFallback src={current.url} alt={current.alt_text || name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">{name}</div>
        )}
      </div>
      {ordered.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {ordered.map((img, i) => (
            <button key={img.id} type="button" onClick={() => setActive(i)} aria-label={`Show photo ${i + 1}`}
              className={`aspect-square relative overflow-hidden rounded-xl border-2 bg-slate-100 ${i === active ? "border-blue-600" : "border-transparent hover:border-slate-300"}`}>
              <ImageWithFallback src={img.url} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
