import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  getGalleryImages,
  getWorkBySlug,
  groupEquipment,
  type Equipment,
  type WorkCase,
} from "@/lib/works-data";
import { WorksGallery } from "./works-gallery";

type Params = { params: Promise<{ slug: string }> };

// 管理画面での追加・編集をすぐ反映するため、リクエストごとに取得する
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) return { title: "施工事例 | BSS Beauty Salon Suppliers" };

  const title = `${work.storeName}（${work.location}）| 施工事例 | BSS`;
  const description = `${work.location}の${work.genre}「${work.storeName}」の施工事例。`;

  return {
    title,
    description,
    alternates: { canonical: `/works/${work.slug}` },
    openGraph: { title, description, url: `/works/${work.slug}`, type: "article" },
  };
}

export default async function WorkDetailPage({ params }: Params) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) notFound();

  const gallery = getGalleryImages(work);
  const equipmentGroups = groupEquipment(work.equipment);

  return (
    <div className="bg-neutral-950">
      <Hero work={work} />

      <BasicInfo work={work} />

      {gallery.length > 0 && (
        <Section en="Gallery" ja="施工写真">
          <WorksGallery images={gallery} />
        </Section>
      )}

      {work.projectDetails.length > 0 && (
        <Section en="Project Details" ja="施工内容" bordered>
          <ul className="flex flex-wrap gap-3">
            {work.projectDetails.map((d) => (
              <li
                key={d}
                className="border border-neutral-800 px-6 py-3 text-sm font-light tracking-wider text-neutral-300"
              >
                {d}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {(equipmentGroups.length > 0 || work.equipmentNote) && (
        <Section en="Equipment Used" ja="使用美容機器" bordered>
          {equipmentGroups.length === 0 && work.equipmentNote && (
            <p className="border border-dashed border-neutral-800 px-6 py-12 text-center text-sm tracking-wider text-neutral-500">
              {work.equipmentNote}
            </p>
          )}
          <div className="flex flex-col gap-12">
            {equipmentGroups.map((group) => (
              <div key={group.category}>
                <div className="mb-6 flex items-center gap-5">
                  <p className="text-[11px] tracking-[0.35em] text-amber-500/90 uppercase">
                    {group.label}
                  </p>
                  <div className="h-px flex-1 bg-neutral-800" />
                </div>

                <ul className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, n) => (
                    <li key={item.code + n} className="bg-neutral-950">
                      <EquipmentCard item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {work.ownerComment && (
        <section className="border-t border-neutral-800 bg-neutral-950 py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="mb-4 text-[10px] tracking-[0.6em] text-amber-500 uppercase">
              Owner Comment
            </p>
            <div className="mx-auto mb-10 h-px w-12 bg-amber-500/40" />
            <blockquote className="text-[15px] leading-[2.1] font-light tracking-wide text-neutral-300">
              {work.ownerComment.body}
            </blockquote>
            {work.ownerComment.name && (
              <p className="mt-8 text-[11px] tracking-[0.3em] text-neutral-500">
                {work.ownerComment.name}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="border-t border-neutral-800 px-6 py-24 text-center">
        <p className="mb-4 text-[10px] tracking-[0.6em] text-amber-500 uppercase">Contact</p>
        <h2 className="mb-12 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          同じような空間づくりをご検討ですか
        </h2>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-block bg-amber-500 px-10 py-4 text-xs font-medium tracking-[0.3em] text-neutral-950 uppercase transition-colors hover:bg-amber-400"
          >
            レイアウト相談
          </Link>
          <Link
            href="/products"
            className="inline-block border border-neutral-700 px-10 py-4 text-xs font-light tracking-[0.3em] text-neutral-400 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            商品を見る
          </Link>
          <Link
            href="/works"
            className="inline-block px-10 py-4 text-xs font-light tracking-[0.3em] text-neutral-500 uppercase transition-colors hover:text-amber-400"
          >
            施工事例一覧へ戻る
          </Link>
        </div>
      </section>
    </div>
  );
}

// ── パーツ ────────────────────────────────────────────────

function EquipmentCard({ item }: { item: Equipment }) {
  const href =
    item.categorySlug && item.productSlug
      ? `/products/${item.categorySlug}/${item.productSlug}`
      : null;

  const body = (
    <>
      {item.imageUrl && (
        <span className="relative block h-20 w-20 shrink-0 overflow-hidden bg-white">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="80px"
            className="object-contain p-1.5 transition-transform duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.08] motion-reduce:group-hover:scale-100"
          />
        </span>
      )}
      <span className="flex min-w-0 flex-col gap-1.5">
        <span className="font-mono text-[11px] tracking-[0.2em] text-amber-500/80">{item.code}</span>
        <span className="text-sm font-light tracking-wider text-neutral-200 transition-colors group-hover:text-amber-300">
          {item.name}
        </span>
        {href && (
          <span className="text-[10px] tracking-[0.25em] text-neutral-500 transition-colors group-hover:text-amber-400">
            商品を見る →
          </span>
        )}
      </span>
    </>
  );

  return href ? (
    <Link href={href} className="group flex items-center gap-5 px-6 py-5">
      {body}
    </Link>
  ) : (
    <div className="group flex items-center gap-5 px-6 py-5">{body}</div>
  );
}

function Hero({ work }: { work: WorkCase }) {
  return (
    <section className="relative min-h-[72vh] overflow-hidden border-b border-neutral-800">
      <Image
        src={work.hero.src}
        alt={work.hero.alt}
        fill
        sizes="100vw"
        unoptimized
        className="object-cover"
        priority
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25"
      />

      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end px-6 pt-32 pb-20">
        <p className="mb-5 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Works
        </p>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="border border-amber-500/30 px-3 py-1 text-[10px] tracking-[0.25em] text-amber-500/90">
            {work.location}
          </span>
          <span className="border border-neutral-700 px-3 py-1 text-[10px] tracking-[0.25em] text-neutral-400">
            {work.genre}
          </span>
        </div>
        <h1 className="text-3xl leading-tight font-light tracking-[0.08em] text-white sm:text-5xl lg:text-6xl">
          {work.storeName}
        </h1>
        <div className="mt-8 h-px w-16 bg-amber-500/50" />
      </div>
    </section>
  );
}

function BasicInfo({ work }: { work: WorkCase }) {
  const rows: { label: string; value: string }[] = [
    { label: "所在地", value: work.location },
    { label: "店舗名", value: work.storeName },
    { label: "店舗ジャンル", value: work.genre },
  ];
  if (work.info.areaTsubo) rows.push({ label: "広さ", value: `約${work.info.areaTsubo}坪` });
  if (work.info.seats) rows.push({ label: "セット面", value: `${work.info.seats}席` });
  if (work.info.shampooUnits)
    rows.push({ label: "シャンプー台", value: `${work.info.shampooUnits}台` });
  if (work.info.openedAt) rows.push({ label: "オープン", value: work.info.openedAt });
  if (work.info.constructionPeriod)
    rows.push({ label: "工期", value: work.info.constructionPeriod });

  return (
    <section className="border-b border-neutral-800 bg-neutral-950 py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* 8項目。スマホ2列×4行、PC は4列×2行で割り切れるようにする */}
        <dl className="grid grid-cols-2 gap-px bg-neutral-800 sm:grid-cols-4">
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
