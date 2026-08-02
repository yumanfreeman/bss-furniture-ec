import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

import { getPublishedRenovations } from "@/lib/renovation-data";

const RENOVATION_TITLE = "Renovation | BSS Beauty Salon Suppliers";
const RENOVATION_DESCRIPTION =
  "既存サロンの改装事例。Before / After で、レイアウト・内装・家具の入替えによる変化をご覧いただけます。";

export const metadata: Metadata = {
  title: RENOVATION_TITLE,
  description: RENOVATION_DESCRIPTION,
  alternates: { canonical: "/renovation" },
  openGraph: {
    title: RENOVATION_TITLE,
    description: RENOVATION_DESCRIPTION,
    url: "/renovation",
    type: "website",
  },
};

export default function RenovationListPage() {
  const items = getPublishedRenovations();

  return (
    <div className="bg-neutral-950">
      {/* ── Hero ── */}
      <section className="border-b border-neutral-800 px-6 py-28 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Renovation
        </p>
        <h1 className="text-3xl leading-snug font-light tracking-wider text-neutral-100 sm:text-4xl">
          サロンの改装事例
        </h1>
        <div className="mx-auto my-10 h-px w-16 bg-amber-500/40" />
        <p className="mx-auto max-w-lg text-sm leading-[2] text-neutral-500">
          今の店舗を活かしながら、印象を大きく変える。
          <br className="hidden sm:block" />
          Before / After で改装の変化をご覧いただけます。
        </p>
      </section>

      {/* ── 一覧 ── */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.slug}
                href={`/renovation/${item.slug}`}
                className="group flex flex-col overflow-hidden border border-amber-500/20 bg-neutral-950 transition-[transform,border-color,box-shadow] duration-[500ms] ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* 完成後の代表写真 */}
                <span className="relative block aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.after.src}
                    alt={item.after.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    unoptimized
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />

                  {/* BEFORE / AFTER ラベル */}
                  <span className="absolute top-5 left-5 flex items-center gap-1.5">
                    <span className="border border-neutral-600 bg-black/55 px-2.5 py-1 text-[9px] tracking-[0.25em] text-neutral-400">
                      BEFORE
                    </span>
                    <span aria-hidden="true" className="text-[10px] text-amber-500/70">
                      /
                    </span>
                    <span className="border border-amber-500/40 bg-black/55 px-2.5 py-1 text-[9px] tracking-[0.25em] text-amber-500/90">
                      AFTER
                    </span>
                  </span>
                </span>

                <span className="flex flex-1 flex-col p-7">
                  <span className="text-[10px] tracking-[0.3em] text-amber-500/80">
                    {item.prefecture}
                  </span>
                  <span className="mt-2.5 text-lg font-light tracking-widest text-neutral-100 transition-colors duration-300 group-hover:text-amber-300">
                    {item.storeName}
                  </span>

                  {item.scope && (
                    <span className="mt-5 text-[11px] leading-[1.9] tracking-wider text-neutral-500">
                      {item.scope}
                    </span>
                  )}

                  <span className="mt-7 inline-flex w-fit flex-col gap-2">
                    <span className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.3em] text-amber-500 uppercase transition-colors duration-300 group-hover:text-amber-300">
                      詳しく見る
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0"
                      >
                        →
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-amber-400/70 transition-[width] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-full motion-reduce:transition-none"
                    />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-neutral-800 px-6 py-24 text-center">
            <p className="text-sm text-neutral-500">リフォーム事例を準備中です。</p>
          </div>
        )}
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-neutral-800 px-6 py-24 text-center">
        <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Contact
        </p>
        <h2 className="mb-12 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          店舗の改装をご検討ですか
        </h2>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-block bg-amber-500 px-10 py-4 text-xs font-medium tracking-[0.3em] text-neutral-950 uppercase transition-colors hover:bg-amber-400"
          >
            リフォーム相談
          </Link>
          <Link
            href="/works"
            className="inline-block border border-neutral-700 px-10 py-4 text-xs font-light tracking-[0.3em] text-neutral-400 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            施工事例を見る
          </Link>
        </div>
      </section>
    </div>
  );
}
