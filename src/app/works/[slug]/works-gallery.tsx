"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

import type { WorkImage } from "@/lib/works-data";

/**
 * 施工写真のギャラリー。
 * 最大5枚。PC は1枚目を大きく、2・3枚目を右に小さく並べ、4・5枚目はその下に横並び。スマホは縦並び。
 * クリックで拡大表示（Lightbox）。
 */
export function WorksGallery({ images }: { images: WorkImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (step: 1 | -1) =>
      setOpenIndex((i) => (i === null ? i : (i + step + images.length) % images.length)),
    [images.length],
  );

  // 拡大中はキーボードで操作でき、背面のスクロールを止める
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openIndex, close, move]);

  if (images.length === 0) return null;

  const [lead, ...rest] = images;
  // 右側に並べる2枚と、その下の段に並べる残り（4・5枚目）
  const side = rest.slice(0, 2);
  const below = rest.slice(2);

  const frame =
    "group relative block w-full overflow-hidden border border-neutral-800 bg-neutral-950 " +
    "transition-[transform,border-color,box-shadow] duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] " +
    "hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] " +
    "focus-visible:outline-none focus-visible:border-amber-500/60 " +
    "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* 1枚目：大きく */}
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          className={`${frame} lg:col-span-2 lg:row-span-2`}
          aria-label={`${lead.alt} を拡大表示`}
        >
          <span className="relative block aspect-[4/3] w-full lg:aspect-[3/2]">
            <Image
              src={lead.src}
              alt={lead.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              unoptimized
              className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              priority
            />
          </span>
          <ZoomIcon />
        </button>

        {/* 2・3枚目：小さく */}
        {side.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setOpenIndex(i + 1)}
            className={frame}
            aria-label={`${img.alt} を拡大表示`}
          >
            <span className="relative block aspect-[4/3] w-full">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                unoptimized
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              />
            </span>
            <ZoomIcon />
          </button>
        ))}
      </div>

      {/* 4・5枚目：大きい写真の下に横並び */}
      {below.length > 0 && (
        <div className={`mt-4 grid grid-cols-1 gap-4 ${below.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {below.map((img, i) => (
            <button
              key={img.src + (i + 3)}
              type="button"
              onClick={() => setOpenIndex(i + 3)}
              className={frame}
              aria-label={`${img.alt} を拡大表示`}
            >
              <span
                className={`relative block w-full ${below.length > 1 ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3] lg:aspect-[21/9]"}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  unoptimized
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </span>
              <ZoomIcon />
            </button>
          ))}
        </div>
      )}

      {/* 拡大表示 */}
      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label="閉じる"
            className="absolute right-5 top-5 rounded-full border border-neutral-700 bg-black/60 p-2.5 text-neutral-300 transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            <X size={18} />
          </button>

          {images.length > 1 && (
            <>
              <NavButton side="left" onClick={() => move(-1)} />
              <NavButton side="right" onClick={() => move(1)} />
            </>
          )}

          <figure
            className="mx-14 flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-4 sm:mx-20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[openIndex].src}
              alt={images[openIndex].alt}
              width={1600}
              height={1200}
              unoptimized
              className="max-h-[78vh] max-w-[88vw] object-contain"
              style={{ width: "auto", height: "auto" }}
            />
            <figcaption className="text-center text-[11px] leading-relaxed tracking-wider text-neutral-500">
              {images[openIndex].alt}
              <span className="ml-3 font-mono text-neutral-700">
                {openIndex + 1} / {images.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

function ZoomIcon() {
  return (
    <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/50 p-1.5 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
      <ZoomIn size={14} className="text-neutral-200" />
    </span>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "前の写真" : "次の写真"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-neutral-700 bg-black/60 p-3 text-neutral-300 transition-colors hover:border-amber-500/60 hover:text-amber-400 ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      <Icon size={18} />
    </button>
  );
}
