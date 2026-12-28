"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  ["board", "Explaining positioning with a tactics board", 0.667],
  ["group", "On the field with four players", 0.667],
  ["medals", "Holding medals at a Surf awards ceremony", 1.5],
  ["touchline", "Giving directions from the touchline", 0.667],
  ["field", "Walking across the training field", 0.667],
] as const;

export function CoachGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const move = (by: number) => setIndex(i => (i + by + photos.length) % photos.length);
  const [file, alt] = photos[index];
  return (
    <section id="gallery" className="bg-mist">
      <div className="section-shell py-12">
        <h2 className="mb-6 text-3xl font-black text-navy">On the field</h2>
        <div className="flex flex-wrap gap-3">
          {photos.map(([name, description, ratio], i) => (
            <button key={name} type="button" aria-label={`Enlarge photo ${i+1}: ${description}`}
              style={{ flexGrow: ratio, aspectRatio: String(ratio), flexBasis: `calc(var(--height) * ${ratio})` }}
              className="relative overflow-hidden rounded-xl bg-navy [--height:52vw] sm:[--height:20vw] lg:[--height:210px] hover:brightness-110 focus-visible:outline-blue-700"
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
              <Image src={`/images/est-coach-${name}.jpg`} alt={description} fill sizes="(max-width: 640px) 100vw, 45vw" className="object-contain" />
            </button>
          ))}
        </div>
        <dialog ref={dialog} aria-label="Coaching photos"
          className="fixed inset-0 m-auto w-[96vw] max-w-5xl rounded-xl bg-navy p-0 text-white backdrop:bg-black/85"
          onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
          onKeyDown={e => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}>
          <div className="flex items-center justify-between px-4">
            <span aria-live="polite">{index+1} / {photos.length}</span>
            <button type="button" className="p-3 font-bold" onClick={() => dialog.current?.close()}>Close ×</button>
          </div>
          <div className="relative h-[min(72dvh,800px)] touch-pan-y"
            onTouchStart={e => { start.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              if (start.current === null) return;
              const delta = e.changedTouches[0].clientX - start.current;
              if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1);
              start.current = null;
            }}>
            <Image src={`/images/est-coach-${file}.jpg`} alt={alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex justify-between px-3 font-bold">
            <button type="button" className="p-4" onClick={() => move(-1)}>← Previous</button>
            <button type="button" className="p-4" onClick={() => move(1)}>Next →</button>
          </div>
        </dialog>
      </div>
    </section>
  );
}
