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

/** 対応できる工事の種類 */
const RENOVATION_WORKS: { ja: string; desc: string }[] = [
  { ja: "受付・レセプション改修", desc: "第一印象を決める受付まわりを作り替えます。" },
  { ja: "セット面の入れ替え", desc: "ミラー・什器を変え、席数や配置も見直します。" },
  { ja: "シャンプーブース改修", desc: "既存の給排水を活かして工期を抑えます。" },
  { ja: "照明計画・交換", desc: "間接照明で空間の見え方を大きく変えます。" },
  { ja: "壁・床の張替え", desc: "素材を変えるだけでも印象は一新されます。" },
  { ja: "美容家具の入替え", desc: "内装に合わせて椅子・ミラー・什器を選定します。" },
];

/** 改装で BSS が担える範囲 */
const WHAT_WE_DO: { en: string; ja: string; desc: string }[] = [
  {
    en: "Current Store Survey",
    ja: "現地調査・現状確認",
    desc: "既存の設備・配管・電気容量を確認し、どこまで活かせるかを見極めます。",
  },
  {
    en: "Layout & Design",
    ja: "レイアウト・内装デザイン",
    desc: "動線と席数を見直し、限られた広さで最大限に活きる配置をご提案します。",
  },
  {
    en: "Furniture Selection",
    ja: "美容家具の選定",
    desc: "海外直輸入の家具から、内装に合うものを素材と色まで揃えて選びます。",
  },
  {
    en: "Construction Management",
    ja: "施工管理",
    desc: "工程を管理し、営業への影響を抑えたスケジュールで進めます。",
  },
];

// 管理画面での追加・編集をすぐ反映するため、リクエストごとに取得する
export const dynamic = "force-dynamic";

export default async function RenovationListPage() {
  const items = await getPublishedRenovations();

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

      {/* ── Renovation Concept ── */}
      <Section en="Renovation Concept" ja="改装の考え方">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="text-xl leading-relaxed font-light tracking-wider text-neutral-100 sm:text-2xl">
              建て替えずに、
              <br className="hidden sm:block" />
              印象だけを変える。
            </h3>
            <div className="mt-7 h-px w-12 bg-amber-500/40" />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-3">
            <p className="text-sm leading-[2.1] text-neutral-400">
              内装をすべて作り直さなくても、サロンの印象は大きく変わります。
              セット面のミラーや照明、床材、家具を入れ替えるだけで、
              同じ広さのまま上質な空間に生まれ変わります。
            </p>
            <p className="text-sm leading-[2.1] text-neutral-400">
              BSSは既存の設備や配管を活かして、工期と費用を抑えた改装をご提案します。
              営業を止めずに進められるかどうかも、物件を拝見したうえでご相談いただけます。
            </p>
          </div>
        </div>
      </Section>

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
                    src={(item.cover ?? item.after).src}
                    alt={(item.cover ?? item.after).alt}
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

      {/* ── 工事内容 ── */}
      <Section en="Renovation Works" ja="工事内容" bordered>
        <ul className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
          {RENOVATION_WORKS.map((w, i) => (
            <li key={w.ja} className="flex flex-col gap-4 bg-neutral-950 px-7 py-10">
              <span className="font-mono text-[11px] tracking-[0.25em] text-neutral-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm font-light tracking-wider text-neutral-100">{w.ja}</p>
              <div className="h-px w-8 bg-amber-600/50" />
              <p className="text-[12px] leading-[1.95] text-neutral-500">{w.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── BSSができること ── */}
      <Section en="What We Do" ja="BSSができること" bordered>
        <div className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2">
          {WHAT_WE_DO.map((s) => (
            <article
              key={s.en}
              className="group flex flex-col gap-4 bg-neutral-950 px-8 py-11 transition-colors duration-500 hover:bg-neutral-900/60 sm:px-10 sm:py-14"
            >
              <h3 className="text-lg font-light tracking-[0.15em] text-neutral-100 transition-colors duration-500 group-hover:text-amber-300">
                {s.en}
              </h3>
              <p className="text-[11px] tracking-[0.25em] text-amber-500/80">{s.ja}</p>
              <div className="h-px w-8 bg-amber-600/50 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />
              <p className="text-[13px] leading-[2] text-neutral-500">{s.desc}</p>
            </article>
          ))}
        </div>
      </Section>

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

/** 英語見出し + 日本語補足の共通セクション（/interior と同じ体裁） */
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
