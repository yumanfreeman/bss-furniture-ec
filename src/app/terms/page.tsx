import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "利用規約 | BSS Beauty Salon Suppliers";
const PAGE_DESCRIPTION =
  "BSS Beauty Salon Suppliers ウェブサイトのご利用にあたっての利用規約";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/terms",
    type: "website",
  },
};

type Section = { heading: string; body: string };

const SECTIONS: Section[] = [
  {
    heading: "第1条（適用）",
    body: "本規約は、BSS Beauty Salon Suppliers（以下「当社」といいます）が運営するウェブサイト（以下「本サイト」といいます）の利用条件を定めるものです。ご利用いただくすべてのお客様（以下「ユーザー」といいます）には、本規約に同意いただいたうえで本サイトをご利用いただきます。",
  },
  {
    heading: "第2条（利用登録・お問い合わせ）",
    body: "本サイトの商品に関するお見積り・ご注文・お問い合わせは、所定のフォームより必要事項を入力の上、送信していただくものとします。当社は、入力内容に虚偽、誤記または記載漏れがあった場合、対応をお断りすることがあります。",
  },
  {
    heading: "第3条（商品の売買契約）",
    body: "本サイトに掲載する商品の価格・仕様・納期は、予告なく変更される場合があります。ご注文内容の確定、お見積り、契約成立時期については、当社からの個別のご案内（見積書・注文確認等）による旨をご了承ください。",
  },
  {
    heading: "第4条（禁止事項）",
    body: "ユーザーは、本サイトの利用にあたり、以下の行為をしてはなりません。\n・法令または公序良俗に違反する行為\n・犯罪行為に関連する行為\n・当社または第三者の知的財産権、肖像権、プライバシー、名誉その他の権利または利益を侵害する行為\n・本サイトのネットワークまたはシステム等に過度な負荷をかける行為\n・当社のサービスの運営を妨害するおそれのある行為\n・不正アクセスをし、またはこれを試みる行為\n・その他、当社が不適切と判断する行為",
  },
  {
    heading: "第5条（本サイトの提供の停止等）",
    body: "当社は、以下のいずれかの事由があると判断した場合、ユーザーに事前に通知することなく本サイトの全部または一部の提供を停止または中断することができるものとします。\n・本サイトにかかるシステムの保守点検または更新を行う場合\n・地震、落雷、火災、停電または天災などの不可抗力により、本サイトの提供が困難となった場合\n・コンピュータまたは通信回線等が事故により停止した場合\n・その他、当社が本サイトの提供が困難と判断した場合",
  },
  {
    heading: "第6条（知的財産権）",
    body: "本サイトに掲載されている文章、画像、ロゴ、デザインその他一切のコンテンツに関する知的財産権は、当社または正当な権利を有する第三者に帰属します。ユーザーは、当社の事前の許諾なく、これらを複製、転載、改変、二次利用等してはなりません。",
  },
  {
    heading: "第7条（免責事項）",
    body: "当社は、本サイトに掲載する情報の正確性、完全性、有用性等について、いかなる保証も行うものではありません。当社は、本サイトに起因してユーザーに生じたあらゆる損害について、当社の故意または重過失による場合を除き、一切の責任を負わないものとします。",
  },
  {
    heading: "第8条（サービス内容の変更等）",
    body: "当社は、ユーザーへの事前の告知をもって、本サイトの内容を変更、追加または廃止することがあり、ユーザーはこれを承諾するものとします。",
  },
  {
    heading: "第9条（利用規約の変更）",
    body: "当社は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更できるものとします。変更後の本規約は、本サイトに掲載したときから効力を生じるものとします。",
  },
  {
    heading: "第10条（準拠法・裁判管轄）",
    body: "本規約の解釈にあたっては、日本法を準拠法とします。本サイトに関して紛争が生じた場合には、当社所在地を管轄する裁判所を専属的合意管轄とします。",
  },
];

export default function TermsPage() {
  return (
    <div className="bg-neutral-950">
      <section className="border-b border-neutral-800 px-6 py-24 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Legal
        </p>
        <h1 className="text-3xl font-light tracking-wider text-neutral-100 sm:text-4xl">
          利用規約
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-14 text-sm leading-[1.9] text-neutral-400">
          この利用規約（以下「本規約」といいます）は、BSS Beauty Salon Suppliers（以下「当社」といいます）が運営するウェブサイト上で提供するサービスの利用条件を定めるものです。
        </p>

        <div className="space-y-12">
          {SECTIONS.map((s) => (
            <div key={s.heading}>
              <h2 className="mb-4 text-sm font-medium tracking-[0.15em] text-amber-500">
                {s.heading}
              </h2>
              <p className="text-sm leading-[1.9] whitespace-pre-line text-neutral-300">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-xs leading-[1.9] text-neutral-600">
          制定日: 2026年7月11日
        </p>
      </section>
    </div>
  );
}
