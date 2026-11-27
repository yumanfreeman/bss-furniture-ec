import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  getImprovements,
  getRenovationBySlug,
  getRenovationPhotos,
  type RenovationCase,
} from "@/lib/renovation-data";
// 施工事例で使っている拡大表示ギャラリーをそのまま流用する（/works 側は変更していない）
import { WorksGallery } from "@/app/works/[slug]/works-gallery";

type Params = { params: Promise<{ slug: string }> };

// 管理画面での追加・編集をすぐ反映するため、リクエストごとに取得する
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = await getRenovationBySlug(slug);
  if (!item) return { title: "リフォーム事例 | BSS Beauty Salon Suppliers" };

  const title = `${item.storeName}（${item.prefecture}）| リフォーム事例 | BSS`;
  const description = `${item.prefecture}のサロン「${item.storeName}」の改装事例。${item.scope ?? ""}`;

  return {
    title,
    description,
    alternates: { canonical: `/renovation/${item.slug}` },
    openGraph: { title, description, url: `/renovation/${item.slug}`, type: "article" },
  };
}

export default async function RenovationDetailPage({ params }: Params) {
  const { slug } = await params;
  const item = await getRenovationBySlug(slug);
  if (!item) notFound();

  const photos = getRenovationPhotos(item);
  const improvements = getImprovements(item);

  return (
    <div className="bg-neutral-950">
      <Hero item={item} />

      <BasicInfo item={item} />

      {/* ── BEFORE / AFTER ── */}
      <Section en="Before / After" ja="改装前後">
        <div className="flex flex-col gap-10">
          {item.pairs.map((pair, n) => (
            <div key={pair.before.src + pair.after.src + n} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <BeforeAfterFrame label="Before" image={pair.before} muted />
              <BeforeAfterFrame label="After" image={pair.after} />
            </div>
          ))}
        </div>
      </Section>

      {/* ── リフォーム内容 ── */}
      {item.renovationItems.length > 0 && (
        <Section en="Renovation Works" ja="リフォーム内容" bordered>
          <ul className="flex flex-wrap gap-3">
            {item.renovationItems.map((r) => (
              <li
                key={r}
                className="border border-neutral-800 px-6 py-3 text-sm font-light tracking-wider text-neutral-300"
              >
                {r}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ── 改善ポイント ── */}
      {improvements.length > 0 && (
        <Section en="Improvements" ja="改善ポイント" bordered>
          <ul className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-3">
            {improvements.map((t, i) => (
              <li key={t} className="flex flex-col gap-4 bg-neutral-950 px-7 py-10">
                <span className="font-mono text-3xl font-extralight text-amber-500/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="h-px w-8 bg-amber-600/50" />
                <p className="text-sm font-light tracking-wider text-neutral-100">{t}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ── 施工写真 ── */}
      {photos.length > 0 && (
        <Section en="Photos" ja="施工写真" bordered>
          <WorksGallery images={photos} />
        </Section>
      )}

      {/* ── CTA ── */}
      <section className="border-t border-neutral-800 px-6 py-24 text-center">
        <p className="mb-4 text-[10px] tracking-[0.6em] text-amber-500 uppercase">Contact</p>
        <h2 className="mb-12 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          同じような改装をご検討ですか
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
          <Link
            href="/products"
            className="inline-block px-10 py-4 text-xs font-light tracking-[0.3em] text-neutral-500 uppercase transition-colors hover:text-amber-400"
          >
            商品を見る
          </Link>
        </div>
      </section>
    </div>
  );
}

// ── パーツ ────────────────────────────────────────────────

function Hero({ item }: { item: RenovationCase }) {
  return (
    <section className="relative min-h-[72vh] overflow-hidden border-b border-neutral-800">
      <Image
        src={(item.cover ?? item.after).src}
        alt={(item.cover ?? item.after).alt}
        fill
        sizes="100vw"
        unoptimized
        // 縦長写真をワイドな Hero に収めると中央（手前の椅子）だけが写るため、
        // 鏡・通路まで見える位置へ上寄せする
        className="object-cover object-[center_30%]"
        priority
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25"
      />

      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end px-6 pt-32 pb-20">
        <p className="mb-5 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Renovation
        </p>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="border border-amber-500/30 px-3 py-1 text-[10px] tracking-[0.25em] text-amber-500/90">
            {item.prefecture}
          </span>
        </div>
        <h1 className="text-3xl leading-tight font-light tracking-[0.08em] text-white sm:text-5xl lg:text-6xl">
          {item.storeName}
        </h1>
        <div className="mt-8 h-px w-16 bg-amber-500/50" />
      </div>
    </section>
  );
}

function BasicInfo({ item }: { item: RenovationCase }) {
  const rows: { label: string; value: string }[] = [
    { label: "所在地", value: item.prefecture },
    { label: "店舗名", value: item.storeName },
  ];
  if (item.areaTsubo) rows.push({ label: "広さ", value: `約${item.areaTsubo}坪` });
  if (item.period) rows.push({ label: "工期", value: item.period });
  if (item.scope) rows.push({ label: "改修範囲", value: item.scope });
  if (item.openedDuringWork !== undefined)
    rows.push({
      label: "営業しながら施工",
      value: item.openedDuringWork ? "可（営業しながら施工）" : "休業して施工",
    });

  return (
    <section className="border-b border-neutral-800 bg-neutral-950 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <dl className="grid grid-cols-2 gap-px bg-neutral-800 sm:grid-cols-3">
          {rows.map((r) => (
            <div key={r.label} className="bg-neutral-950 px-5 py-6">
              <dt className="mb-2 text-[10px] tracking-[0.25em] text-neutral-600 uppercase">
                {r.label}
              </dt>
              <dd className="text-sm font-light tracking-wider text-neutral-200">{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function BeforeAfterFrame({
  label,
  image,
  muted,
}: {
  label: string;
  image: { src: string; alt: string };
  muted?: boolean;
}) {
  return (
    <figure
      className={`relative overflow-hidden border ${muted ? "border-neutral-800" : "border-amber-500/35"}`}
    >
      <span
        className={`absolute top-5 left-5 z-10 border bg-black/60 px-3.5 py-1.5 text-[10px] tracking-[0.3em] uppercase ${
          muted
            ? "border-neutral-700 text-neutral-400"
            : "border-amber-500/40 text-amber-500/90"
        }`}
      >
        {label}
      </span>
      <span className="relative block aspect-[4/3] w-full">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          unoptimized
          // After は縦長写真のため上寄せにし、鏡と通路まで見える引きの構図にする
          className={`object-cover ${muted ? "brightness-90 saturate-[0.85]" : "object-[center_30%]"}`}
        />
      </span>
    </figure>
  );
}

function Section({
  en,
  ja,
  children,
  bordered,
}: {
  en: string;
  ja: string;
  children: React.ReactNode;
  bordered?: boolean;
}) {
  return (
    <section className={bordered ? "border-t border-neutral-800 py-24" : "py-24"}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <p className="mb-3 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
            {en}
          </p>
          <h2 className="text-xl font-light tracking-wider text-neutral-200">{ja}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
