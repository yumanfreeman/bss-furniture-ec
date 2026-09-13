import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Globe2, Sparkles, LayoutGrid, Building2, type LucideIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { sortCategories } from "@/lib/category-order";
import { ProductCard } from "@/components/product-card";
import { ServiceCardCarousel } from "@/components/service-card-carousel";
import { HeroBackground } from "@/components/hero-background";
import { FindYourStyle } from "@/components/find-your-style";
import { CategoryHighlight } from "@/components/category-highlight";
import { INSTAGRAM_URL } from "@/lib/social";
import type { Category, ProductListItem } from "@/lib/types";

export const dynamic = "force-dynamic";

const TOP_TITLE = "BSS Beauty Salon Suppliers | 美容家具・美容器具の卸販売";
const TOP_DESCRIPTION =
  "セット椅子・シャンプー台・ミラー・ワゴンなど美容家具の卸販売。内装デザイン・リフォーム・開業支援までワンストップでサポートするBSS Beauty Salon Suppliers。";

export const metadata: Metadata = {
  title: TOP_TITLE,
  description: TOP_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TOP_TITLE,
    description: TOP_DESCRIPTION,
    url: "/",
    type: "website",
  },
};

const INSTAGRAM_POSTS: { key: string; gradient: string; label: string }[] = [
  { key: "ig1", gradient: "from-neutral-700 to-neutral-900",  label: "Salon Interior" },
  { key: "ig2", gradient: "from-amber-950/70 to-neutral-900", label: "Chair Detail"   },
  { key: "ig3", gradient: "from-neutral-600 to-neutral-900",  label: "Mirror Unit"    },
  { key: "ig4", gradient: "from-amber-900/40 to-neutral-950", label: "Grand Opening"  },
];

const STRENGTHS: {
  key: string;
  icon: LucideIcon;
  en: string;
  ja: string;
  desc: string;
}[] = [
  {
    key: "imported",
    icon: Globe2,
    en: "Imported Design Furniture",
    ja: "海外デザイン家具",
    desc: "世界の美容家具ブランドを厳選し、日本のサロンへ直輸入でお届けします。",
  },
  {
    key: "space",
    icon: Sparkles,
    en: "Salon Space Design",
    ja: "サロン空間提案",
    desc: "家具選定だけでなく、内装コンセプトからトータルでご提案します。",
  },
  {
    key: "layout",
    icon: LayoutGrid,
    en: "Layout Consultation",
    ja: "レイアウト相談",
    desc: "動線や座席配置など、空間設計を無料でご相談いただけます。",
  },
  {
    key: "support",
    icon: Building2,
    en: "Opening & Renovation Support",
    ja: "開業・改装サポート",
    desc: "開業計画から改装工事まで、一貫してサポートいたします。",
  },
];

const WORKS_CARDS: {
  key: string;
  en: string;
  ja: string;
  tag: string;
  gradient: string;
  accentFrom: string;
}[] = [
  {
    key: "luxury",
    en: "Luxury Salon",
    ja: "ラグジュアリーサロン",
    tag: "Interior Design",
    gradient: "from-neutral-700 via-neutral-800 to-neutral-950",
    accentFrom: "from-amber-950/60",
  },
  {
    key: "modern",
    en: "Modern Minimal",
    ja: "モダンミニマル",
    tag: "Full Renovation",
    gradient: "from-neutral-600 via-neutral-800 to-neutral-950",
    accentFrom: "from-neutral-700/40",
  },
  {
    key: "opening",
    en: "Opening Support",
    ja: "開業トータルサポート",
    tag: "Grand Opening",
    gradient: "from-amber-950/80 via-neutral-900 to-neutral-950",
    accentFrom: "from-amber-900/30",
  },
];

// Hero 直下の横スクロールカード。
// 商品だけでなく施工・内装・開業支援・コンサルへも誘導するための 5 枚。
const CATEGORY_CARDS: {
  key: string;
  en: string;
  ja: string;
  desc: string;
  href: string;
  image: string;
  /** 画像の上に重ねる色味。カードごとの差別化に使う */
  tint: string;
}[] = [
  {
    key: "products",
    en: "Products",
    ja: "商品一覧",
    desc: "セット椅子・シャンプー台・ミラーなど、サロン家具を一覧から。",
    href: "/products",
    image: "/images/cards/products.jpg",
    tint: "from-amber-950/45",
  },
  {
    key: "works",
    en: "Works",
    ja: "施工事例",
    desc: "実際に手がけたサロンの空間づくりをご覧いただけます。",
    href: "/works",
    image: "/images/cards/works.jpg",
    tint: "from-neutral-700/35",
  },
  {
    key: "renovation",
    en: "Renovation",
    ja: "リフォーム・改装",
    desc: "今の店舗を活かしながら、印象を大きく変える改装をご提案します。",
    href: "/renovation",
    image: "/images/cards/renovation.jpg",
    tint: "from-stone-700/40",
  },
  {
    key: "opening",
    en: "Opening Support",
    ja: "開業サポート",
    desc: "物件探しから什器の選定まで、開業を一貫して支えます。",
    href: "/opening-support",
    image: "/images/cards/opening-support.jpg",
    tint: "from-amber-900/40",
  },
  {
    key: "consulting",
    en: "Consulting",
    ja: "コンサルティング",
    desc: "集客・採用・運営まで、サロン経営のご相談に応じます。",
    href: "/consulting",
    image: "/images/cards/consulting.jpg",
    tint: "from-zinc-700/35",
  },
];

export default async function TopPage() {
  const supabase = createClient();

  const SELECT_COLS =
    "id, product_name, slug, sku, selling_price, color, " +
    "categories(id, name, slug), " +
    "product_images(id, image_url, image_type, alt_text, sort_order)";

  // Category Highlights に出す主要カテゴリ。商品数が多く slug が URL 安全なものだけ扱う
  const HIGHLIGHT_CATEGORIES = [
    { slug: "salon-chair", en: "Salon Chair", ja: "セット椅子" },
    { slug: "barber-chair", en: "Barber Chair", ja: "バーバーチェア" },
    { slug: "mirror", en: "Mirror", ja: "ミラー" },
  ] as const;
  /** カテゴリごとに見せる代表商品の数 */
  const HIGHLIGHT_SIZE = 3;

  const [{ data: categoriesData }, { data: featuredRaw }] = await Promise.all([
    supabase.from("categories").select("id, name, slug").order("name"),
    supabase
      .from("products")
      .select(SELECT_COLS)
      .not("category_id", "is", null)
      .eq("visibility", "public")
      .eq("featured", true)
      .order("featured_order", { ascending: true, nullsFirst: false })
      .order("sku", { ascending: true, nullsFirst: false })
      .limit(8),
  ]);

  // featured=true の商品だけを出す。件数が少なくても最新商品では埋めない
  // （管理画面で選んだ商品だけを代表として見せるため）
  const featured = (featuredRaw ?? []) as unknown as ProductListItem[];

  const rawCats = (categoriesData ?? []) as Category[];
  const categories = sortCategories(rawCats);

  // Category Highlights 用に、カテゴリごとの代表商品を少数だけ取得する。
  // 全件を取って絞るより軽いので、カテゴリ単位の問い合わせを並列で投げる
  const highlightResults = await Promise.all(
    HIGHLIGHT_CATEGORIES.map(async (c) => {
      const cat = rawCats.find((x) => x.slug === c.slug);
      if (!cat) return null;
      const { data } = await supabase
        .from("products")
        .select(SELECT_COLS)
        .eq("category_id", cat.id)
        .eq("visibility", "public")
        .order("sku", { ascending: true, nullsFirst: false })
        .limit(HIGHLIGHT_SIZE);
      const items = (data ?? []) as unknown as ProductListItem[];
      return items.length > 0 ? { ...c, items } : null;
    }),
  );
  const highlights = highlightResults.filter((h): h is NonNullable<typeof h> => h !== null);

  // サロン設置イメージ（image_type === 'usage'、公開中のBSS商品のみ）を
  // WORKSセクションのプレビューとして最大3件取得
  type UsageImageRow = {
    id: string;
    image_url: string | null;
    alt_text: string | null;
    products: { visibility: string; category_id: string | null } | { visibility: string; category_id: string | null }[] | null;
  };

  const { data: usageImagesRaw } = await supabase
    .from("product_images")
    .select("id, image_url, alt_text, products!inner(visibility, category_id)")
    .eq("image_type", "usage")
    .eq("products.visibility", "public")
    .not("products.category_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(3);

  const usageImages = ((usageImagesRaw ?? []) as unknown as UsageImageRow[])
    .filter((img): img is UsageImageRow & { image_url: string } => !!img.image_url);

  return (
    <div>
      {/* ── ヒーローバナー ── */}
      <section className="relative min-h-[85vh] overflow-hidden border-b border-neutral-800">
        {/* 背景画像 + グラデーションオーバーレイ（左濃・右薄／視認性を保ちつつ少し弱めた）
            表示のたびに3枚からランダムで1枚。オーバーレイと cover/center は共通 */}
        <HeroBackground />

        {/* コンテンツ */}
        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 pt-28 pb-24">
          <div className="max-w-xl [text-shadow:0_2px_16px_rgba(0,0,0,0.55)]">
            <p className="mb-8 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
              Beauty Salon Suppliers
            </p>
            <h1 className="font-light leading-[0.95] tracking-[0.1em] text-white">
              <span className="block text-6xl sm:text-7xl lg:text-8xl">DESIGN</span>
              <span className="block text-6xl sm:text-7xl lg:text-8xl">YOUR</span>
              <span className="block text-6xl text-amber-400 sm:text-7xl lg:text-8xl">
                SUCCESS.
              </span>
            </h1>
            <div className="my-8 h-px w-16 bg-amber-500/50" />
            <p className="text-sm leading-loose text-neutral-200">
              家具の提供だけでなく、内装デザイン・レイアウト相談・
              <br className="hidden sm:block" />
              開業支援まで一貫してサポートします。
            </p>
            <p className="mt-2 text-xs leading-loose text-neutral-400">
              セット椅子・シャンプー台・ミラー・ワゴン
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-block bg-amber-500 px-10 py-4 text-xs font-medium tracking-[0.3em] text-neutral-950 uppercase transition-colors duration-300 hover:bg-amber-500/90"
              >
                BSSについて
              </Link>
              <Link
                href="/contact"
                className="inline-block border border-amber-500/40 px-10 py-4 text-xs font-medium tracking-[0.3em] text-neutral-200 uppercase transition-colors duration-300 hover:border-amber-500/70 hover:text-amber-300"
              >
                無料レイアウト相談
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── サービスカード（横スクロール／Hero 直下） ── */}
      {/* 旧「カテゴリカード」「カテゴリナビ（チップ）」はこのカードUIが役割を兼ねるため統合・削除 */}
      <ServiceCardCarousel cards={CATEGORY_CARDS} />

      {/* ── BSSの強み（サービス一覧は Hero 直下のカードが担う） ── */}
      <section className="border-t border-b border-neutral-800 bg-neutral-950 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
              Why BSS
            </p>
            <h2 className="text-2xl font-light tracking-wider text-neutral-100 sm:text-3xl">
              家具の卸販売だけでは終わらない、
              <br className="hidden sm:block" />
              サロンづくりのパートナー
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px bg-neutral-800 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.key}
                  className="flex flex-col items-center gap-4 bg-neutral-950 px-6 py-12 text-center transition-colors duration-300 hover:bg-neutral-900"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/30">
                    <Icon size={20} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-light tracking-[0.15em] text-neutral-100">
                      {s.en}
                    </p>
                    <p className="mt-1 text-xs tracking-wider text-neutral-500">{s.ja}</p>
                  </div>
                  <p className="text-xs leading-[1.9] text-neutral-500">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ① Featured Collection（管理画面で featured にした商品のみ・最大8件） ── */}
      {featured.length > 0 && (
        <section className="border-t border-neutral-800 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14">
              <p className="mb-3 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
                Featured Collection
              </p>
              <h2 className="text-xl font-light tracking-wider text-neutral-200">注目商品</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ② Find Your Style（既存ページへの導線のみ） ── */}
      <FindYourStyle />

      {/* ── ③ Category Highlights（カテゴリごとに代表商品だけ） ── */}
      {highlights.length > 0 && (
        <section className="border-t border-neutral-800 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14">
              <p className="mb-3 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
                Category Highlights
              </p>
              <h2 className="text-xl font-light tracking-wider text-neutral-200">
                カテゴリから探す
              </h2>
            </div>

            <div className="flex flex-col gap-16">
              {highlights.map((h) => (
                <CategoryHighlight
                  key={h.slug}
                  en={h.en}
                  ja={h.ja}
                  slug={h.slug}
                  items={h.items}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ④ All Products ── */}
      <section className="border-t border-neutral-800 px-6 py-24 text-center">
        <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
          All Products
        </p>
        <h2 className="mb-12 text-2xl font-light tracking-wider text-neutral-200 sm:text-3xl">
          すべての商品から探す
        </h2>
        <Link
          href="/products"
          className="inline-block border border-neutral-700 px-12 py-4 text-xs font-light tracking-[0.3em] text-neutral-300 uppercase transition-colors hover:border-amber-500/60 hover:text-amber-400"
        >
          すべての商品を見る
        </Link>
      </section>

      {/* ── WORKS ── */}
      <section className="border-t border-neutral-800 bg-neutral-950 py-24">
        <div className="mx-auto max-w-7xl px-6">

          {/* ヘッダー */}
          <div className="mb-16">
            <p className="mb-3 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
              Works
            </p>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-3xl font-light leading-tight tracking-wider text-neutral-100 sm:text-4xl">
                Salon Design
                <br />
                <span className="text-amber-400">&amp; Renovation</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
                家具の納品だけでなく、内装設計・リフォーム・開業まで
                <br className="hidden sm:block" />
                一貫してサポートします。
              </p>
            </div>
            <div className="mt-8 h-px w-full bg-neutral-800" />
          </div>

          {/* カード3枚（サロン設置イメージがあれば実写真、無ければプレースホルダー） */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {usageImages.length > 0
              ? usageImages.map((img, i) => (
                  <Link
                    key={img.id}
                    href="/works"
                    className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden border border-neutral-800 transition-all duration-500 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
                  >
                    <Image
                      src={img.image_url}
                      alt={img.alt_text ?? "サロン設置イメージ"}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <span className="absolute right-5 top-5 font-mono text-5xl font-light text-white/10 select-none">
                      0{i + 1}
                    </span>
                    <span className="relative m-5 self-end border border-amber-500/30 px-3 py-1 text-[10px] tracking-[0.25em] text-amber-500/80 uppercase">
                      Salon Case
                    </span>
                  </Link>
                ))
              : WORKS_CARDS.map((w, i) => (
                  <div
                    key={w.key}
                    className="group relative flex flex-col overflow-hidden border border-neutral-800 transition-all duration-500 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
                  >
                    {/* プレースホルダー背景 */}
                    <div
                      className={`relative flex aspect-[4/3] w-full items-end bg-gradient-to-br ${w.gradient}`}
                    >
                      {/* ゴールドアクセント光 */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${w.accentFrom} to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80`}
                      />
                      {/* 番号 */}
                      <span className="absolute right-5 top-5 font-mono text-5xl font-light text-white/8 select-none">
                        0{i + 1}
                      </span>
                      {/* タグ */}
                      <span className="relative m-5 self-end border border-amber-500/30 px-3 py-1 text-[10px] tracking-[0.25em] text-amber-500/80 uppercase">
                        {w.tag}
                      </span>
                    </div>

                    {/* テキスト */}
                    <div className="flex flex-col gap-1 bg-neutral-900 p-5">
                      <p className="text-base font-light tracking-widest text-neutral-100 transition-colors duration-300 group-hover:text-amber-300">
                        {w.en}
                      </p>
                      <p className="text-xs tracking-wider text-neutral-500">{w.ja}</p>
                    </div>
                  </div>
                ))}
          </div>

          {/* /works への導線 */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/works"
              className="inline-flex items-center gap-4 border border-neutral-700 px-10 py-4 text-xs font-light tracking-[0.4em] text-neutral-400 uppercase transition-all duration-300 hover:border-amber-500/60 hover:text-amber-400"
            >
              施工事例をすべて見る
              <span className="font-mono tracking-normal transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

        </div>
      </section>

      {/* ── INSTAGRAM ── */}
      <section className="border-t border-neutral-800 bg-neutral-950 py-24">
        <div className="mx-auto max-w-7xl px-6">

          {/* ヘッダー */}
          <div className="mb-16 text-center">
            <p className="mb-4 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
              Instagram
            </p>
            <h2 className="text-3xl font-light tracking-wider text-neutral-100 sm:text-4xl">
              Follow Our Design Stories
            </h2>
            <div className="mx-auto my-6 h-px w-16 bg-amber-500/40" />
            <p className="mx-auto max-w-md text-sm leading-relaxed text-neutral-500">
              最新の納品事例、サロン空間、海外美容家具の世界観を
              <br className="hidden sm:block" />
              Instagramで発信しています。
            </p>
          </div>

          {/* 投稿グリッド（4枚） */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {INSTAGRAM_POSTS.map((post) => (
              <a
                key={post.key}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden border border-neutral-800 transition-all duration-500 hover:border-amber-500/40 hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              >
                {/* グラデーションプレースホルダー */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${post.gradient} transition-transform duration-700 group-hover:scale-105`}
                />

                {/* ホバーオーバーレイ */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-400 group-hover:bg-black/30" />

                {/* 中央アイコン（常時表示、控えめ） */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-8 w-8 items-center justify-center opacity-15 transition-opacity duration-300 group-hover:opacity-40">
                    <div className="relative h-full w-full">
                      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-amber-400" />
                      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-amber-400" />
                    </div>
                  </div>
                </div>

                {/* ラベル（ホバー時） */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-8 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="text-[10px] tracking-[0.2em] text-neutral-300 uppercase">
                    {post.label}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Instagram 導線ボタン */}
          <div className="mt-14 flex justify-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 border border-neutral-700 px-10 py-4 text-xs font-light tracking-[0.4em] text-neutral-400 uppercase transition-all duration-300 hover:border-amber-500/60 hover:text-amber-400"
            >
              Instagramを見る
              <span className="font-mono tracking-normal">→</span>
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}
