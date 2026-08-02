import Link from "next/link";
import type { Metadata } from "next";

const INTERIOR_TITLE = "Interior Design & Renovation | BSS Beauty Salon Suppliers";
const INTERIOR_DESCRIPTION =
  "美容室のコンセプト設計から内装デザイン・リフォーム・家具選定まで。BSSはサロン空間づくりを一貫してサポートします。";

export const metadata: Metadata = {
  title: INTERIOR_TITLE,
  description: INTERIOR_DESCRIPTION,
  alternates: { canonical: "/interior" },
  openGraph: {
    title: INTERIOR_TITLE,
    description: INTERIOR_DESCRIPTION,
    url: "/interior",
    type: "website",
  },
};

/** 対応できる内容。説明は2行程度に収める */
const SERVICES: { key: string; num: string; en: string; ja: string; desc: string }[] = [
  {
    key: "concept",
    num: "01",
    en: "Concept Design",
    ja: "コンセプト設計",
    desc: "ターゲットと価格帯から、サロンの世界観を設計します。ブランドの方向性を空間に落とし込みます。",
  },
  {
    key: "layout",
    num: "02",
    en: "Layout Planning",
    ja: "レイアウト設計",
    desc: "席数・動線・水回りの位置を整理し、無理のない配置をご提案します。将来の増席も見据えて計画します。",
  },
  {
    key: "renovation",
    num: "03",
    en: "Interior & Renovation",
    ja: "内装工事・リフォーム",
    desc: "設計から施工・仕上げまで一貫して対応します。営業への影響を抑えたスケジュールで進めます。",
  },
  {
    key: "furniture",
    num: "04",
    en: "Furniture Coordination",
    ja: "美容家具・設備選定",
    desc: "椅子・ミラー・シャンプー台を内装に合わせて選定します。素材と色を揃え、統一感のある空間に仕上げます。",
  },
];

/** 相談から完成までの流れ */
const PROCESS: { num: string; ja: string; desc: string }[] = [
  { num: "01", ja: "無料相談", desc: "ご要望とご予算をお聞かせください。" },
  { num: "02", ja: "ヒアリング・現地確認", desc: "物件を拝見し、条件を確認します。" },
  { num: "03", ja: "レイアウト・デザイン提案", desc: "図面とイメージでご提案します。" },
  { num: "04", ja: "見積もり・施工", desc: "内容を確定し、工事を進めます。" },
  { num: "05", ja: "家具設置・完成", desc: "家具を設置し、お引き渡しします。" },
];

/** 対応できるデザインの方向性 */
const STYLES: { en: string; ja: string; desc: string }[] = [
  { en: "Luxury", ja: "ラグジュアリー", desc: "黒とゴールドで魅せる、上質で重厚な空間。" },
  { en: "Modern", ja: "モダン", desc: "直線と素材感で構成する、洗練された空間。" },
  { en: "Minimal", ja: "ミニマル", desc: "余白を活かし、人と商品を主役にする空間。" },
  { en: "Barber", ja: "メンズ・バーバー", desc: "レザーと真鍮で仕上げる、重厚感のある空間。" },
  { en: "Natural", ja: "ナチュラル", desc: "木とグリーンで整える、居心地のよい空間。" },
];

export default function InteriorPage() {
  return (
    <div className="bg-neutral-950">
      {/* ── Hero ── */}
      <section className="border-b border-neutral-800 px-6 py-32 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Interior
        </p>
        <h1 className="text-4xl leading-snug font-light tracking-wider text-neutral-100 sm:text-5xl">
          Interior Design
          <br />
          <span className="text-amber-400">&amp; Renovation</span>
        </h1>
        <div className="mx-auto my-10 h-px w-16 bg-amber-500/40" />
        <p className="mx-auto max-w-lg text-sm leading-[2] text-neutral-500">
          コンセプト設計から内装工事、美容家具の選定まで。
          <br className="hidden sm:block" />
          サロンづくりを、まとめてお任せいただけます。
        </p>
      </section>

      {/* ── SERVICE ── */}
      <Section en="Service" ja="対応できること">
        <div className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.key}
              className="group flex flex-col gap-4 bg-neutral-950 px-8 py-11 transition-colors duration-500 hover:bg-neutral-900/60 sm:px-10 sm:py-14"
            >
              <span className="font-mono text-[11px] tracking-[0.25em] text-neutral-700">
                {s.num}
              </span>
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

      {/* ── PROCESS ── */}
      <Section en="Process" ja="相談から完成までの流れ" bordered>
        <ol className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((p) => (
            <li key={p.num} className="flex flex-col gap-4 bg-neutral-950 px-7 py-10">
              <span className="font-mono text-3xl font-extralight text-amber-500/30">{p.num}</span>
              <div className="h-px w-8 bg-amber-600/50" />
              <p className="text-sm font-light tracking-wider text-neutral-100">{p.ja}</p>
              <p className="text-[12px] leading-[1.9] text-neutral-500">{p.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── DESIGN STYLE ── */}
      <Section en="Design Style" ja="対応できるデザイン" bordered>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STYLES.map((s) => (
            <article
              key={s.en}
              className="group relative flex flex-col justify-between border border-neutral-800 bg-neutral-950 px-8 py-10 transition-[transform,border-color,box-shadow] duration-[500ms] ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {/* 内側のゴールド細線 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[6px] border border-amber-400/0 transition-colors duration-500 group-hover:border-amber-400/20"
              />
              <div className="relative">
                <p className="text-xl font-light tracking-[0.2em] text-neutral-100 uppercase transition-colors duration-500 group-hover:text-amber-300">
                  {s.en}
                </p>
                <p className="mt-2.5 text-[11px] tracking-[0.25em] text-amber-500/80">{s.ja}</p>
              </div>
              <div className="relative mt-8">
                <div className="mb-5 h-px w-8 bg-amber-600/50 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />
                <p className="text-[12px] leading-[1.95] text-neutral-500">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ── WORKS ── */}
      <section className="border-t border-neutral-800 px-6 py-28 text-center">
        <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Our Works
        </p>
        <h2 className="mb-8 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          施工事例
        </h2>
        <div className="mx-auto mb-12 h-px w-12 bg-amber-500/40" />
        <p className="mx-auto mb-12 max-w-md text-sm leading-[1.9] text-neutral-500">
          実際に手がけたサロンの空間づくりをご覧いただけます。
        </p>
        <Link
          href="/works"
          className="inline-block border border-neutral-700 px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-300 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
        >
          施工事例を見る
        </Link>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-neutral-800 px-6 py-28 text-center">
        <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Create Your Salon
        </p>
        <h2 className="mb-8 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          サロンづくりをはじめる
        </h2>
        <p className="mx-auto mb-14 max-w-md text-sm leading-[1.9] text-neutral-500">
          内装、レイアウト、美容家具まで一括でご相談いただけます。
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-block bg-amber-500 px-12 py-4 text-xs font-medium tracking-[0.3em] text-neutral-950 uppercase transition-colors hover:bg-amber-400"
          >
            無料レイアウト相談
          </Link>
          <Link
            href="/products"
            className="inline-block border border-neutral-700 px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-400 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            商品を見る
          </Link>
        </div>
      </section>
    </div>
  );
}

/** 英語見出し + 日本語補足の共通セクション */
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
    <section className={bordered ? "border-t border-neutral-800 py-28" : "py-28"}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16">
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
