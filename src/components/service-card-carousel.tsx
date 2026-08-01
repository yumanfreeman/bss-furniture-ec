"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type ServiceCard = {
  key: string;
  en: string;
  ja: string;
  desc: string;
  href: string;
  image: string;
  /** 画像の上に重ねる色味。カードごとの差別化に使う */
  tint: string;
};

/**
 * Hero 直下のサービス誘導カード。
 * PC では 5 枚が横に並び、画面が狭い場合は横スクロール（スマホはスワイプ）になる。
 * 左右の矢印はスクロール可能なときだけ表示する。
 */
export function ServiceCardCarousel({ cards }: { cards: ServiceCard[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // スクロール位置から矢印の表示可否を判定する
  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  // カード 1 枚分ぶんスクロールする
  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-service-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  const arrowBase =
    "absolute top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-amber-500/30 bg-black/70 p-3.5 text-amber-400/90 backdrop-blur-md transition-[background-color,border-color,color,box-shadow] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-amber-500/70 hover:bg-black/85 hover:text-amber-300 hover:shadow-[0_8px_28px_-10px_rgba(0,0,0,0.9)] focus-visible:outline-none md:flex";

  return (
    // Hero の直下に置き、余韻がそのまま続くよう上の余白を詰めて境界線も引かない。
    // 見出しは持たせない（「OUR SERVICES」の説明セクションは下に別途置く）。
    <section className="bg-neutral-950 pt-8 pb-20 sm:pt-10 sm:pb-24">
      <div className="relative mx-auto max-w-7xl">
        {/* 左矢印 */}
        {canScrollLeft && (
          <button
            type="button"
            aria-label="前へ"
            onClick={() => scrollByCard(-1)}
            className={`${arrowBase} left-2`}
          >
            <ChevronLeft size={18} />
          </button>
        )}

        {/* 右矢印 */}
        {canScrollRight && (
          <button
            type="button"
            aria-label="次へ"
            onClick={() => scrollByCard(1)}
            className={`${arrowBase} right-2`}
          >
            <ChevronRight size={18} />
          </button>
        )}

        {/* スクローラー本体（スマホはスワイプ） */}
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pt-2 pb-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card, i) => (
            <Link
              key={card.key}
              href={card.href}
              data-service-card
              className={[
                "group relative block w-[78vw] shrink-0 snap-start overflow-hidden rounded-sm",
                "bg-neutral-950 will-change-transform",
                // ゴールドの細いボーダー
                "border border-amber-500/20",
                // 動かす対象を限定してガタつきを防ぐ。イージングは Apple 系の上品なカーブ
                "transition-[transform,box-shadow,border-color] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
                // 6px ふわっと浮く / ゴールド強調 / 深く柔らかい影
                "hover:-translate-y-1.5 hover:border-amber-500/70",
                "hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]",
                "focus-visible:-translate-y-1.5 focus-visible:border-amber-500/70 focus-visible:outline-none",
                // 動きを抑える設定の環境では浮かせない
                "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                "sm:w-[46vw] lg:w-[calc((100%-6rem)/5)]",
              ].join(" ")}
            >
              {/* 画像（全面） */}
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 46vw, 78vw"
                  // Vercel の画像最適化枠を使い切ると 402 で表示できなくなるため直接配信する
                  unoptimized
                  className="object-cover brightness-[0.62] transition-[transform,filter] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform group-hover:scale-[1.05] group-hover:brightness-[0.78] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  priority={i < 2}
                />

                {/* カードごとの色味（黒基調を崩さない範囲でごく淡く） */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-t ${card.tint} to-transparent opacity-60`}
                />

                {/* 文字の可読性を確保する黒グラデーション */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10"
                />

                {/* 内側のゴールドの細線（ホバーで浮かび上がる） */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[7px] rounded-[1px] border border-amber-400/0 transition-colors duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:border-amber-400/25"
                />

                {/* 右上のインデックス */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 right-7 font-mono text-[10px] tracking-[0.25em] text-white/25 transition-colors duration-[400ms] group-hover:text-amber-400/60 sm:top-8 sm:right-8"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* コンテンツ */}
                <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-8">
                  {/* ゴールドライン */}
                  <div className="mb-5 h-px w-8 bg-amber-500/60 transition-[width,background-color] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />

                  {/* 英語タイトル */}
                  <p className="text-[17px] leading-tight font-light tracking-[0.16em] text-white sm:text-lg">
                    {card.en}
                  </p>

                  {/* 日本語タイトル */}
                  <p className="mt-2 text-[11px] tracking-[0.22em] text-white/70">
                    {card.ja}
                  </p>

                  {/* 説明 */}
                  <p className="mt-5 text-[11px] leading-[1.9] text-white/55">
                    {card.desc}
                  </p>

                  {/* 詳しく見る（下線が伸びる） */}
                  <span className="mt-7 inline-flex w-fit flex-col gap-2">
                    <span className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.3em] text-amber-500 uppercase transition-colors duration-[400ms] group-hover:text-amber-300">
                      詳しく見る
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      >
                        →
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-amber-400/70 transition-[width] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-full motion-reduce:transition-none"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
