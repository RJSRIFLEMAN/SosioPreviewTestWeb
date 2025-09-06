"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const images = [
  "/gallery/gallery1.svg",
  "/gallery/gallery2.svg",
  "/gallery/gallery3.svg",
  "/gallery/gallery4.svg",
  "/gallery/gallery5.svg",
];

export default function ImageCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let scroll = 0;
    const step = () => {
      scroll += 0.5; // px per frame
      el.scrollLeft = scroll;
      if (scroll >= el.scrollWidth / 2) scroll = 0;
      requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-6">
        <div
          ref={trackRef}
          className="relative flex overflow-x-scroll no-scrollbar gap-4 rounded-2xl border border-neutral-200 bg-white p-4"
        >
          {/* Render images twice for seamless loop */}
          {[...images, ...images].map((src, i) => (
            <div key={i} className="relative shrink-0 w-80 h-48 md:w-96 md:h-56 overflow-hidden rounded-xl">
              <Image
                src={src}
                alt={`gallery-${i}`}
                fill
                className="object-cover"
                priority={i < 3}
              />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-neutral-500">
          Geser untuk melihat galeri — ganti gambar di folder <code>/public/gallery</code>.
        </p>
      </div>

      {/* Quote overlay */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-full border border-neutral-200 shadow-sm">
          <q className="text-sm md:text-base font-medium">
            {""When information flows faster than deliberation, democracy must learn to breathe.""} 
          </q>
        </div>
      </div>
    </section>
  );
}
