"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { getCart, updateQuantity, removeFromCart, type CartItem } from "@/lib/cart";

export const dynamic = "force-dynamic";

function formatYen(n: number | null) {
  // 価格未設定は「価格が 0 円」ではなく「正式見積が必要」を意味する。
  if (n === null) return "お見積り";
  return new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(n);
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(getCart());
    setMounted(true);
  }, []);

  function handleQuantity(productId: string, qty: number) {
    updateQuantity(productId, qty);
    setItems(getCart());
  }

  function handleRemove(productId: string) {
    removeFromCart(productId);
    setItems(getCart());
  }

  // 参考小計には価格が判明している商品だけを含める。
  // 価格未設定の商品を 0 円として足し込まないこと。
  const subtotal = items
    .filter((it) => it.unitPrice !== null)
    .reduce((sum, it) => sum + (it.unitPrice as number) * it.quantity, 0);
  const hasUnpriced = items.some((it) => it.unitPrice === null);
  // 価格が判明している商品が 1 件もない場合は金額を出さない。
  // unitPrice === 0（本当に 0 円）は「判明している」として扱うため ￥0 と表示される。
  const hasPriced = items.some((it) => it.unitPrice !== null);

  if (!mounted) return null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      {/* ヘッダー */}
      <div className="mb-10">
        <p className="text-[9px] font-medium tracking-[0.5em] text-amber-500 uppercase">Quote List</p>
        <h1 className="mt-1 text-2xl font-light tracking-wider text-neutral-200">見積もりリスト</h1>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-6 py-20 text-center">
          <ShoppingCart size={40} className="text-neutral-700" />
          <p className="text-sm text-neutral-500">見積もりリストに商品がありません</p>
          <Link
            href="/products"
            className="border border-amber-500/50 px-6 py-2.5 text-xs font-medium tracking-widest text-amber-400 uppercase transition-colors hover:bg-amber-500/10"
          >
            商品を見る
          </Link>
        </div>
      ) : (
        <>
          {/* 商品リスト */}
          <div className="divide-y divide-neutral-800">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-wrap items-center gap-4 py-6 sm:flex-nowrap sm:gap-5"
              >
                {/* 画像 */}
                <Link
                  href={`/products/${item.categorySlug}/${item.productSlug}`}
                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900 sm:h-20 sm:w-20"
                >
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.productName}
                      fill
                      sizes="80px"
                      // 商品画像は Storage から直接配信する（Vercel の最適化枠を使わない）
                      unoptimized
                      className="object-contain p-1"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[9px] text-neutral-700">
                      NO IMG
                    </div>
                  )}
                </Link>

                {/* 商品情報 */}
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.categorySlug}/${item.productSlug}`}
                    className="text-sm font-medium text-neutral-200 hover:text-amber-400 line-clamp-2"
                  >
                    {item.productName}
                  </Link>
                  {item.sku && (
                    <p className="mt-0.5 font-mono text-[10px] text-neutral-600">{item.sku}</p>
                  )}
                  <p className="mt-1 text-sm font-medium text-amber-400">
                    {formatYen(item.unitPrice)}
                  </p>
                </div>

                {/* 数量・小計・削除（モバイルは折り返して1行、PCは既存レイアウトを維持） */}
                <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:contents">
                  {/* 数量 */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleQuantity(item.productId, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-neutral-200"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm text-neutral-200">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantity(item.productId, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-neutral-200"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* 小計 */}
                  <div className="shrink-0 text-right sm:w-24">
                    <p className="text-sm text-neutral-300">
                      {item.unitPrice !== null
                        ? formatYen(item.unitPrice * item.quantity)
                        : "—"}
                    </p>
                  </div>

                  {/* 削除 */}
                  <button
                    onClick={() => handleRemove(item.productId)}
                    className="shrink-0 text-neutral-700 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 合計 */}
          <div className="mt-8 space-y-3 border-t border-neutral-800 pt-8">
            {hasUnpriced && (
              <p className="text-xs leading-relaxed text-amber-500/80">
                ※ お見積りの商品は参考小計に含まれていません。
              </p>
            )}
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-400">参考小計</span>
              <span className="text-lg font-light text-amber-400">
                {formatYen(hasPriced ? subtotal : null)}
              </span>
            </div>
            <p className="text-[10px] leading-relaxed text-neutral-600">
              価格未設定の商品・送料・設置費・施工費等は含まれていません。
              <br />
              正式なお見積りは、内容を確認のうえご案内いたします。
            </p>
          </div>

          {/* アクションボタン */}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/checkout"
              className="flex items-center justify-center rounded-xl bg-amber-500 px-6 py-4 text-sm font-medium tracking-wide text-neutral-950 transition-colors hover:bg-amber-400"
            >
              この内容で見積もりを依頼する
            </Link>
            <Link
              href="/products"
              className="flex items-center justify-center rounded-xl border border-neutral-700 px-6 py-4 text-sm font-medium text-neutral-400 transition-colors hover:border-neutral-500 hover:text-neutral-200"
            >
              他の商品を見る
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
