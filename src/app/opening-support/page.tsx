import Link from "next/link";
import type { Metadata } from "next";

const OPENING_SUPPORT_TITLE = "Opening Support | BSS Beauty Salon Suppliers";
const OPENING_SUPPORT_DESCRIPTION =
  "物件選定、レイアウト、内装、美容家具、開業準備まで。BSSがサロン開業をトータルサポートします。";

export const metadata: Metadata = {
  title: OPENING_SUPPORT_TITLE,
  description: OPENING_SUPPORT_DESCRIPTION,
  alternates: { canonical: "/opening-support" },
  openGraph: {
    title: OPENING_SUPPORT_TITLE,
    description: OPENING_SUPPORT_DESCRIPTION,
    url: "/opening-support",
    type: "website",
  },
};

/** 物件探しからオープンまでの流れ */
const FLOW: { num: string; ja: string; desc: string }[] = [
  {
    num: "01",
    ja: "無料相談",
    desc: "開業時期、エリア、予算、希望するサロンのイメージを伺います。",
  },
  {
    num: "02",
    ja: "物件探し・物件確認",
    desc: "候補物件の広さ、設備、導線、工事条件などを確認します。",
  },
  {
    num: "03",
    ja: "レイアウト設計",
    desc: "セット面、シャンプー台、受付、待合などの配置を計画します。",
  },
  {
    num: "04",
    ja: "内装デザイン・見積もり",
    desc: "サロンコンセプトに合わせた内装デザインと工事費用をご提案します。",
  },
  {
    num: "05",
    ja: "美容家具・設備選定",
    desc: "チェア、セット面、シャンプー台、レセプション、ソファーなどを選定します。",
  },
  {
    num: "06",
    ja: "施工・設置",
    desc: "内装工事、美容家具の搬入、設置まで進行管理します。",
  },
  {
    num: "07",
    ja: "オープン準備",
    desc: "開業前の最終確認や必要な準備をサポートします。",
  },
];

/** BSSのサポート内容 */
const SUPPORTS: { en: string; ja: string; desc: string }[] = [
  {
    en: "Property Selection",
    ja: "物件選定サポート",
    desc: "広さ・設備・工事条件を確認し、サロンとして成立する物件かを一緒に判断します。",
  },
  {
    en: "Layout Planning",
    ja: "レイアウト設計",
    desc: "席数と動線から配置を計画します。将来の増席も見据えて設計します。",
  },
  {
    en: "Interior & Construction",
    ja: "内装デザイン・施工",
    desc: "コンセプト設計から施工・仕上げまで対応します。工程はこちらで管理します。",
  },
  {
    en: "Furniture & Equipment",
    ja: "美容家具・設備選定",
    desc: "内装に合わせて家具と設備を選定します。素材と色を揃えて統一感を出します。",
  },
  {
    en: "Schedule Management",
    ja: "開業スケジュール管理",
    desc: "物件契約から開業日まで逆算して進めます。納期の遅れを未然に防ぎます。",
  },
  {
    en: "Pre-Opening Support",
    ja: "オープン準備サポート",
    desc: "設備の動作確認や什器の最終調整を行います。開業直前まで伴走します。",
  },
];

export default function OpeningSupportPage() {
  return (
    <div className="bg-neutral-950">
      {/* ── Hero ── */}
      <section className="border-b border-neutral-800 px-6 py-32 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Opening Support
        </p>
        <h1 className="mx-auto max-w-3xl text-2xl leading-snug font-light tracking-wider text-neutral-100 sm:text-4xl">
          物件探しからオープンまで、
          <br className="hidden sm:block" />
          <span className="text-amber-400">サロン開業をトータルサポート</span>
        </h1>
        <div className="mx-auto my-10 h-px w-16 bg-amber-500/40" />
        <p className="mx-auto max-w-lg text-sm leading-[2] text-neutral-500">
          物件選定、レイアウト、内装、美容家具、開業準備まで、
          <br className="hidden sm:block" />
          サロンづくりに必要な工程を一括でサポートします。
        </p>
      </section>

      {/* ── OPENING FLOW ── */}
      <Section en="Opening Flow" ja="物件探しからオープンまでの流れ">
        <ol className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map((f) => (
            <li key={f.num} className="flex flex-col gap-4 bg-neutral-950 px-7 py-10">
              <span className="font-mono text-3xl font-extralight text-amber-500/30">{f.num}</span>
              <div className="h-px w-8 bg-amber-600/50" />
              <p className="text-sm font-light tracking-wider text-neutral-100">{f.ja}</p>
              <p className="text-[12px] leading-[1.95] text-neutral-500">{f.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── SUPPORT CONTENT ── */}
      <Section en="Support Content" ja="BSSのサポート内容" bordered>
        <div className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPORTS.map((s) => (
            <article
              key={s.ja}
              className="group flex flex-col gap-4 bg-neutral-950 px-8 py-11 transition-colors duration-500 hover:bg-neutral-900/60"
            >
              <p className="text-[15px] font-light tracking-[0.15em] text-neutral-100 transition-colors duration-500 group-hover:text-amber-300">
                {s.en}
              </p>
              <p className="text-[11px] tracking-[0.25em] text-amber-500/80">{s.ja}</p>
              <div className="h-px w-8 bg-amber-600/50 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />
              <p className="text-[12px] leading-[1.95] text-neutral-500">{s.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="border-t border-neutral-800 px-6 py-28 text-center">
        <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Start Your Salon
        </p>
        <h2 className="mb-8 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          サロン開業について相談する
        </h2>
        <div className="mx-auto mb-14 h-px w-12 bg-amber-500/40" />
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-block bg-amber-500 px-12 py-4 text-xs font-medium tracking-[0.3em] text-neutral-950 uppercase transition-colors hover:bg-amber-400"
          >
            無料相談
          </Link>
          <Link
            href="/works"
            className="inline-block border border-neutral-700 px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-400 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            施工事例を見る
          </Link>
          <Link
            href="/products"
            className="inline-block px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-500 uppercase transition-colors hover:text-amber-400"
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
