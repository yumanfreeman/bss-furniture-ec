"use client";

import { useEffect, useState } from "react";

/**
 * Hero の背景画像。
 *
 * ページを開くたびに 3 枚から 1 枚をランダムで表示する（表示中は切り替えない）。
 *
 * サーバーとクライアントで別の画像を選ぶと hydration mismatch になるため、
 * 初回描画は必ず HERO_IMAGES[0] を出し、マウント後の useEffect で選び直している。
 * 背景以外（コピー・ボタン・レイアウト）は Server Component 側に残している。
 */

/** 1枚目は初回描画にも使うため、常に既定の画像を先頭に置く */
const HERO_IMAGES = [
  "/images/hero.jpg",
  "/images/hero_luxury_01.jpg",
  "/images/hero_luxury_02.jpg",
] as const;

/** 文字の視認性を保つための黒グラデーション。3枚に共通で適用する */
const OVERLAY =
  "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.52) 50%, rgba(0,0,0,0.16) 100%)";

/** 直前に表示した画像を覚えておくキー */
const LAST_KEY = "bss-hero-last";

export function HeroBackground() {
  const [src, setSrc] = useState<string>(HERO_IMAGES[0]);

  useEffect(() => {
    // マウント後に決めるため、サーバー描画との不一致が起きない。
    // 単純なランダムだと 1/3 の確率で前回と同じ画像になり「変わっていない」
    // ように見えるため、直前の1枚を除いた中から選ぶ。
    let last: string | null = null;
    try {
      last = sessionStorage.getItem(LAST_KEY);
    } catch {
      // プライベートモードなどで読めない場合は単純なランダムにする
    }

    const candidates = HERO_IMAGES.filter((i) => i !== last);
    const pool = candidates.length > 0 ? candidates : HERO_IMAGES;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    setSrc(pick);
    try {
      sessionStorage.setItem(LAST_KEY, pick);
    } catch {
      // 保存できなくても表示には影響しない
    }
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `${OVERLAY}, url('${src}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
