import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "プライバシーポリシー | BSS Beauty Salon Suppliers";
const PAGE_DESCRIPTION =
  "BSS Beauty Salon Suppliers におけるプライバシーポリシー（個人情報の取り扱いについて）";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/privacy",
    type: "website",
  },
};

type Section = { heading: string; body: string };

// メールアドレスは公開前に確定次第、実データへ差し替える。
const CONTACT_EMAIL = "公開前に記載予定";

const SECTIONS: Section[] = [
  {
    heading: "第1条（個人情報）",
    body: "「個人情報」とは、個人情報保護法にいう「個人情報」を指すものとし、生存する個人に関する情報であって、氏名、住所、電話番号、メールアドレスその他の記述等により特定の個人を識別できる情報を指します。",
  },
  {
    heading: "第2条（個人情報の収集方法）",
    body: "当社は、お客様がお問い合わせフォームやご注文フォームをご利用になる際に、氏名、会社名（サロン名）、住所、電話番号、メールアドレス等の個人情報をお尋ねすることがあります。",
  },
  {
    heading: "第3条（個人情報を収集・利用する目的）",
    body: "当社が個人情報を収集・利用する目的は、以下のとおりです。\n・商品・サービスの提供、お見積り、ご注文の確認、配送手配のため\n・お問い合わせ・アフターサポートへの対応のため\n・利用規約に違反したお客様への対応のため\n・上記の利用目的に付随する目的のため",
  },
  {
    heading: "第4条（利用目的の変更）",
    body: "当社は、利用目的が変更前と関連性を有すると合理的に認められる場合に限り、個人情報の利用目的を変更するものとします。利用目的の変更を行った場合には、変更後の目的について、当社所定の方法により、お客様に通知またはウェブサイト上に公表いたします。",
  },
  {
    heading: "第5条（個人情報の第三者提供）",
    body: "当社は、次に掲げる場合を除いて、あらかじめお客様の同意を得ることなく、第三者に個人情報を提供することはありません。ただし、個人情報保護法その他の法令で認められる場合を除きます。\n・商品の配送・設置のため、配送業者・協力事業者に必要な範囲で提供する場合\n・人の生命、身体または財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき\n・国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合",
  },
  {
    heading: "第6条（個人情報の開示・訂正・削除）",
    body: "当社は、お客様ご本人から個人情報の開示・訂正・追加・削除・利用停止等を求められたときは、お客様ご本人からのご請求であることを確認の上、法令に従い遅滞なく対応いたします。",
  },
  {
    heading: "第7条（個人情報の安全管理）",
    body: "当社は、取得した個人情報の漏えい、滅失または毀損の防止その他の個人情報の安全管理のために必要かつ適切な措置を講じます。",
  },
  {
    heading: "第8条（Cookie等の利用について）",
    body: "当社ウェブサイトでは、サービス向上のためCookie等の技術を利用する場合があります。Cookieによって個人が特定されることはありません。ブラウザの設定によりCookieの利用を拒否することも可能ですが、その場合一部機能がご利用いただけないことがあります。",
  },
  {
    heading: "第9条（プライバシーポリシーの変更）",
    body: "本ポリシーの内容は、法令その他本ポリシーに別段の定めのある事項を除いて、お客様に通知することなく変更することができるものとします。変更後のプライバシーポリシーは、当ウェブサイトに掲載したときから効力を生じるものとします。",
  },
  {
    heading: "第10条（お問い合わせ窓口）",
    body: `本ポリシーに関するお問い合わせは、以下のメールアドレスまたはお問い合わせフォームよりお願いいたします。\nメールアドレス: ${CONTACT_EMAIL}`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-neutral-950">
      <section className="border-b border-neutral-800 px-6 py-24 text-center">
        <p className="mb-5 text-[10px] font-medium tracking-[0.7em] text-amber-500 uppercase">
          Legal
        </p>
        <h1 className="text-3xl font-light tracking-wider text-neutral-100 sm:text-4xl">
          プライバシーポリシー
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-14 text-sm leading-[1.9] text-neutral-400">
          BSS Beauty Salon Suppliers（以下「当社」といいます）は、お客様の個人情報を適切に取り扱うことが社会的責務であると考え、以下のとおりプライバシーポリシー（以下「本ポリシー」といいます）を定めます。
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
