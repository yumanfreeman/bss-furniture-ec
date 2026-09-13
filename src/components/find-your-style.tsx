import Link from "next/link";

/**
 * テイスト・用途から探す導線。
 *
 * 品番や SKU を知らなくても目的地にたどり着けるようにするためのもの。
 * 新しいタグやカラムは持たせず、既存のカテゴリページと既存の紹介ページへ送るだけ。
 */
const STYLES: { en: string; ja: string; href: string }[] = [
  { en: "Luxury", ja: "ラグジュアリー", href: "/interior" },
  { en: "Modern", ja: "モダン", href: "/interior" },
  { en: "Minimal", ja: "ミニマル", href: "/interior" },
  { en: "Barber", ja: "バーバー", href: "/products/barber-chair" },
  { en: "Premium Chair", ja: "セット椅子", href: "/products/salon-chair" },
  { en: "Opening Package", ja: "開業パッケージ", href: "/opening-support" },
  { en: "Renovation", ja: "改装", href: "/renovation" },
];

export function FindYourStyle() {
  return (
    <section className="border-t border-neutral-800 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <p className="mb-3 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
            Find Your Style
          </p>
          <h2 className="text-xl font-light tracking-wider text-neutral-200">
            テイストから探す
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-px bg-neutral-800 sm:grid-cols-4">
          {STYLES.map((s) => (
            <Link
              key={s.en}
              href={s.href}
              className="group flex flex-col gap-3 bg-neutral-950 px-6 py-8 transition-colors duration-500 hover:bg-neutral-900/60 sm:px-8 sm:py-10"
            >
              <span className="text-[15px] font-light tracking-[0.16em] text-neutral-100 transition-colors duration-500 group-hover:text-amber-300">
                {s.en}
              </span>
              <span className="text-[11px] tracking-[0.25em] text-amber-500/80">{s.ja}</span>
              <span className="h-px w-8 bg-amber-600/50 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
