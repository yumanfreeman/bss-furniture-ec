import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import type { ProductListItem } from "@/lib/types";

/**
 * カテゴリごとの代表商品を少数だけ見せるブロック。
 *
 * トップに全商品を並べず、各カテゴリの雰囲気だけ伝えて
 * 「このカテゴリをすべて見る」で一覧へ送る。
 * 商品カードは既存の ProductCard をそのまま使う。
 */
export function CategoryHighlight({
  en,
  ja,
  slug,
  items,
}: {
  en: string;
  ja: string;
  slug: string;
  items: ProductListItem[];
}) {
  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium tracking-[0.5em] text-amber-500 uppercase">
            {en}
          </p>
          <h3 className="mt-1.5 text-lg font-light tracking-wider text-neutral-200">{ja}</h3>
        </div>
        <Link
          href={`/products/${slug}`}
          className="group inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.3em] text-amber-500 uppercase transition-colors duration-300 hover:text-amber-300"
        >
          このカテゴリをすべて見る
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0"
          >
            →
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {items.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
