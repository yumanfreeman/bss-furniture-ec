import Link from "next/link";
import type { Metadata } from "next";

const CONSULTING_TITLE = "Consulting | BSS Beauty Salon Suppliers";
const CONSULTING_DESCRIPTION =
  "開業後の集客、人材採用、店舗運営、スタッフ管理など、サロン経営に関する課題をご相談いただけます。";

export const metadata: Metadata = {
  title: CONSULTING_TITLE,
  description: CONSULTING_DESCRIPTION,
  alternates: { canonical: "/consulting" },
  openGraph: {
    title: CONSULTING_TITLE,
    description: CONSULTING_DESCRIPTION,
    url: "/consulting",
    type: "website",
  },
};

/** コンサルティングの対応範囲 */
const SERVICES: { num: string; en: string; ja: string; desc: string; note?: string }[] = [
  {
    num: "01",
    en: "Customer Acquisition",
    ja: "集客サポート",
    desc: "新規集客、再来店促進、SNS、広告、口コミ対策など、店舗に合った集客方法を整理します。",
  },
  {
    num: "02",
    en: "Recruitment",
    ja: "求人サポート",
    desc: "求人媒体の選定、募集内容、サロンの魅力の伝え方など、採用活動をサポートします。",
  },
  {
    num: "03",
    en: "Store Operation",
    ja: "店舗運営サポート",
    desc: "売上管理、予約導線、メニュー構成、業務改善など、日々の店舗運営を見直します。",
  },
  {
    num: "04",
    en: "Subsidy Support",
    ja: "助成金・補助金サポート",
    desc: "利用可能な制度の確認や申請準備についてサポートします。",
    note: "制度の利用可否や採択を保証するものではありません。必要に応じて専門家と連携します。",
  },
  {
    num: "05",
    en: "Staff Management",
    ja: "スタッフ管理",
    desc: "役割分担、教育、評価、ミーティング、職場環境など、スタッフが働きやすい運営体制づくりを支援します。",
  },
];

/** 相談の受け方 */
const STYLES: { en: string; ja: string; desc: string }[] = [
  {
    en: "Single Session",
    ja: "単発相談",
    desc: "課題が明確な場合に、一度きりでご相談いただけます。",
  },
  {
    en: "Ongoing Support",
    ja: "継続サポート",
    desc: "定期的に状況を確認しながら、改善を積み重ねていきます。",
  },
  {
    en: "With Opening Support",
    ja: "開業支援とセットでの相談",
    desc: "開業準備と並行して、オープン後の運営まで見据えてご相談いただけます。",
  },
];

export default function ConsultingPage() {
  return (
    <div className="bg-neutral-950">
      {/* ── Hero ── */}
      <section className="border-b border-neutral-800 px-6 py-32 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Consulting
        </p>
        <h1 className="mx-auto max-w-3xl text-2xl leading-snug font-light tracking-wider text-neutral-100 sm:text-4xl">
          集客・求人・運営まで、
          <br className="hidden sm:block" />
          <span className="text-amber-400">サロン経営をサポート</span>
        </h1>
        <div className="mx-auto my-10 h-px w-16 bg-amber-500/40" />
        <p className="mx-auto max-w-lg text-sm leading-[2] text-neutral-500">
          開業後の集客、人材採用、店舗運営、スタッフ管理など、
          <br className="hidden sm:block" />
          サロン経営に関する課題をご相談いただけます。
        </p>
      </section>

      {/* ── CONSULTING SERVICES ── */}
      <Section en="Consulting Services" ja="ご相談いただける内容">
        <div className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.num}
              className="group flex flex-col gap-4 bg-neutral-950 px-8 py-11 transition-colors duration-500 hover:bg-neutral-900/60"
            >
              <span className="font-mono text-3xl font-extralight text-amber-500/30">{s.num}</span>
              <p className="text-[15px] font-light tracking-[0.15em] text-neutral-100 transition-colors duration-500 group-hover:text-amber-300">
                {s.en}
              </p>
              <p className="text-[11px] tracking-[0.25em] text-amber-500/80">{s.ja}</p>
              <div className="h-px w-8 bg-amber-600/50 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />
              <p className="text-[12px] leading-[1.95] text-neutral-500">{s.desc}</p>
              {s.note && (
                <p className="mt-1 border-l border-neutral-800 pl-4 text-[11px] leading-[1.9] text-neutral-600">
                  {s.note}
                </p>
              )}
            </article>
          ))}
        </div>
      </Section>

      {/* ── SUPPORT STYLE ── */}
      <Section en="Support Style" ja="相談方法" bordered>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STYLES.map((s) => (
            <article
              key={s.en}
              className="group relative flex flex-col border border-neutral-800 bg-neutral-950 px-8 py-10 transition-[transform,border-color,box-shadow] duration-[500ms] ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {/* 内側のゴールド細線 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[6px] border border-amber-400/0 transition-colors duration-500 group-hover:border-amber-400/20"
              />
              <div className="relative">
                <p className="text-[15px] font-light tracking-[0.18em] text-neutral-100 uppercase transition-colors duration-500 group-hover:text-amber-300">
                  {s.en}
                </p>
                <p className="mt-2.5 text-[11px] tracking-[0.25em] text-amber-500/80">{s.ja}</p>
                <div className="mt-6 mb-5 h-px w-8 bg-amber-600/50 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16 group-hover:bg-amber-400" />
                <p className="text-[12px] leading-[1.95] text-neutral-500">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {/* 料金は未確定のため金額を出さない */}
        <p className="mt-12 text-center text-[12px] tracking-wider text-neutral-500">
          内容に応じて個別にご案内します
        </p>
      </Section>

      {/* ── CTA ── */}
      <section className="border-t border-neutral-800 px-6 py-28 text-center">
        <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          Grow Your Salon
        </p>
        <h2 className="mb-8 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          サロン経営の課題を相談する
        </h2>
        <div className="mx-auto mb-14 h-px w-12 bg-amber-500/40" />
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-block bg-amber-500 px-12 py-4 text-xs font-medium tracking-[0.3em] text-neutral-950 uppercase transition-colors hover:bg-amber-400"
          >
            相談する
          </Link>
          <Link
            href="/opening-support"
            className="inline-block border border-neutral-700 px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-400 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
          >
            開業サポートを見る
          </Link>
          <Link
            href="/works"
            className="inline-block px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-500 uppercase transition-colors hover:text-amber-400"
          >
            施工事例を見る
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
