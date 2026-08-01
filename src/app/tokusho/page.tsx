import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "特定商取引法に基づく表記 | BSS Beauty Salon Suppliers";
const PAGE_DESCRIPTION =
  "特定商取引法に基づく表記（BSS Beauty Salon Suppliers）";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/tokusho" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/tokusho",
    type: "website",
  },
};

type Row = { label: string; value: string };

// 所在地・電話番号・メールアドレスは公開前に確定次第、実データへ差し替える。
const ROWS: Row[] = [
  { label: "販売事業者名", value: "Beauty Salon Suppliers" },
  { label: "運営統括責任者", value: "Yuma Kasai" },
  { label: "所在地", value: "公開前に記載予定" },
  { label: "電話番号", value: "公開前に記載予定" },
  { label: "受付時間", value: "Web受付" },
  { label: "メールアドレス", value: "公開前に記載予定" },
  { label: "商品代金以外の必要料金", value: "配送料・設置費用等（商品ごとに商品ページ・お見積りにて表示）" },
  { label: "お支払い方法", value: "銀行振込" },
  { label: "お支払い時期", value: "ご注文時50%、設置完了後50%" },
  { label: "商品の引渡し時期", value: "オーダー後 約45日" },
  {
    label: "返品・交換について",
    value: "初期不良のみ対応いたします。受注生産品のため、お客様都合による返品・交換はお受けできません。",
  },
  { label: "動作環境等", value: "該当なし（家具・什器のため）" },
];

export default function TokushoPage() {
  return (
    <div className="bg-neutral-950">
      <section className="border-b border-neutral-800 px-6 py-24 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Legal
        </p>
        <h1 className="text-3xl font-light tracking-wider text-neutral-100 sm:text-4xl">
          特定商取引法に基づく表記
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <div className="border border-neutral-800">
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-2 border-b border-neutral-800 px-6 py-6 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <p className="text-xs font-medium tracking-[0.1em] text-amber-500">
                {row.label}
              </p>
              <p className="text-sm leading-[1.9] whitespace-pre-line text-neutral-300">
                {row.value}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs leading-[1.9] text-neutral-600">
          ※ 「公開前に記載予定」の項目は、確定次第速やかに更新いたします。
        </p>
      </section>
    </div>
  );
}
