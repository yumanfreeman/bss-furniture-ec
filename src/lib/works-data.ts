/**
 * 施工事例データ（1店舗 = 1ページ）
 *
 * データは Supabase の case_studies（case_type = 'construction'）にあり、
 * BSS 管理画面の「施工・リフォーム事例」から追加・編集する。
 * 公開にした事例は /works の一覧と /works/[slug] の詳細ページに自動で出る。
 */
import { createClient } from "@/lib/supabase/server";
import { slugifyForUrl } from "@/lib/slugify";
import {
  caseImageSrc,
  fetchPublishedCaseStudies,
  sortedImages,
  type CaseStudyImageRow,
  type CaseStudyRow,
} from "@/lib/case-studies-db";

// ── 使用美容機器のカテゴリ ────────────────────────────────
// 将来 categories テーブルの slug と対応させる想定。
export const EQUIPMENT_CATEGORIES = [
  "mirror",
  "chair",
  "shampoo",
  "reception",
  "sofa",
] as const;

export type EquipmentCategory = (typeof EQUIPMENT_CATEGORIES)[number];

export const EQUIPMENT_CATEGORY_LABEL: Record<EquipmentCategory, string> = {
  mirror: "セット面",
  chair: "チェアー",
  shampoo: "シャンプー台",
  reception: "レセプション台",
  sofa: "ソファー",
};

/** 施工で使用した美容機器の 1 点 */
export type Equipment = {
  /** 商品コード。将来 products.sku と突き合わせる */
  code: string;
  name: string;
  category: EquipmentCategory;
  /**
   * 将来の商品ページ連携用。両方が揃うと
   * /products/{categorySlug}/{productSlug} へリンクできる。
   * 今回はリンクを張らないため未設定でよい。
   */
  categorySlug?: string;
  productSlug?: string;
  /** BSS の商品と一致したときの商品写真 */
  imageUrl?: string;
};

export type WorkImage = {
  src: string;
  alt: string;
};

/** 施工写真の上限。メイン1枚 + サブ4枚 */
export const MAX_GALLERY_IMAGES = 5;

export type WorkCase = {
  /** URL に使う。/works/{slug} */
  slug: string;

  // ── 店舗情報 ──
  storeName: string;
  /** 所在地。都道府県だけでなく市区名まで含められる。例: "大阪・心斎橋" */
  location: string;
  /** 美容室 / Barber / アイラッシュ / ネイル など */
  genre: string;

  // ── 基本情報 ──
  info: {
    /** 広さ（坪） */
    areaTsubo?: number;
    /** セット面の席数 */
    seats?: number;
    /** シャンプー台の台数 */
    shampooUnits?: number;
    /** オープン年月。例: "2026年3月" */
    openedAt?: string;
    /** 工期。例: "約7日" / "約40日" */
    constructionPeriod?: string;
  };

  // ── 画像 ──
  hero: WorkImage;
  /** 最大 5 枚。6枚目以降は表示しない */
  gallery: WorkImage[];

  /** 施工内容。説明文は付けず、短い項目名だけ */
  projectDetails: string[];

  /** 使用美容機器 */
  equipment: Equipment[];
  /**
   * 商品コードが未確定のときに表示する注記（例: "確認中"）。
   * equipment が空でもこれがあればセクションを表示する。推測でコードを作らないための逃げ道。
   */
  equipmentNote?: string;

  ownerComment?: {
    body: string;
    /** 例: "オーナー 山田様" */
    name?: string;
  };

  /** 公開状態。false の事例は一覧にも詳細にも出さない */
  published: boolean;
  /** 一覧の並び順。小さいほど先。未設定は最後 */
  sortOrder?: number;
};

// ── 施工事例データ（Supabase から取得） ─────────────────────
// 事例の追加・編集・写真の差し替えは BSS 管理画面の「施工・リフォーム事例」で行う。

function toWorkCase(row: CaseStudyRow): WorkCase {
  const images = sortedImages(row);
  const cover = images.find((i) => i.image_role === "cover") ?? images[0];
  const gallery = images.filter((i) => i !== cover && i.image_role !== "cover");
  const toImage = (i: CaseStudyImageRow): WorkImage => ({
    src: caseImageSrc(i.storage_path),
    alt: i.caption ?? row.title,
  });

  return {
    slug: row.slug ?? "",
    storeName: row.title,
    location: row.area ?? "",
    genre: row.genre ?? "",
    info: {
      areaTsubo: row.area_tsubo == null ? undefined : Number(row.area_tsubo),
      seats: row.seats ?? undefined,
      shampooUnits: row.shampoo_units ?? undefined,
      openedAt: row.opened_at ?? undefined,
      constructionPeriod: row.construction_period ?? undefined,
    },
    hero: cover ? toImage(cover) : { src: "/images/hero.jpg", alt: row.title },
    gallery: gallery.map(toImage),
    projectDetails: row.project_details ?? [],
    equipment: (row.equipment ?? [])
      .filter((e) => (e.name ?? "").trim() || (e.code ?? "").trim())
      .map((e) => ({
        code: e.code ?? "",
        name: e.name ?? "",
        category: (EQUIPMENT_CATEGORIES as readonly string[]).includes(e.category ?? "")
          ? (e.category as EquipmentCategory)
          : "chair",
      })),
    equipmentNote: row.equipment_note ?? undefined,
    ownerComment: row.owner_comment
      ? { body: row.owner_comment, name: row.owner_name ?? undefined }
      : undefined,
    published: true,
    sortOrder: row.sort_order,
  };
}

// ── 取得ヘルパー ──────────────────────────────────────────

type ProductMatchRow = {
  sku: string | null;
  product_code: string | null;
  product_name: string;
  categories: { slug: string } | { slug: string }[] | null;
  product_images: { image_url: string | null; image_type: string; sort_order: number }[] | null;
};

/**
 * 使用美容機器に BSS 商品の写真とリンク先を付ける。
 * 管理画面で入力した商品コード（または商品名）が、公開中の商品の SKU・品番・商品名と一致したものだけ。
 */
async function attachEquipmentProducts(works: WorkCase[]): Promise<WorkCase[]> {
  const keys = Array.from(
    new Set(works.flatMap((w) => w.equipment.flatMap((e) => [e.code, e.name])).map((v) => v.trim()).filter(Boolean)),
  );
  if (keys.length === 0) return works;

  const supabase = createClient();
  const select = "sku, product_code, product_name, categories(slug), product_images(image_url, image_type, sort_order)";
  const results = await Promise.all(
    (["sku", "product_code", "product_name"] as const).map((col) =>
      supabase.from("products").select(select).eq("visibility", "public").in(col, keys),
    ),
  );
  const products = results.flatMap((r) => (r.data ?? []) as unknown as ProductMatchRow[]);
  if (products.length === 0) return works;

  const byKey = new Map<string, ProductMatchRow>();
  for (const p of products) {
    for (const v of [p.sku, p.product_code, p.product_name]) {
      if (v) byKey.set(v.trim().toLowerCase(), p);
    }
  }

  return works.map((w) => ({
    ...w,
    equipment: w.equipment.map((e) => {
      const p = byKey.get(e.code.trim().toLowerCase()) ?? byKey.get(e.name.trim().toLowerCase());
      if (!p) return e;
      const imgs = (p.product_images ?? []).slice().sort((a, b) => a.sort_order - b.sort_order);
      const main = imgs.find((i) => i.image_type === "main") ?? imgs[0];
      const cat = Array.isArray(p.categories) ? p.categories[0] : p.categories;
      return {
        ...e,
        imageUrl: main?.image_url ?? undefined,
        categorySlug: cat?.slug,
        productSlug: p.sku ? slugifyForUrl(p.sku) : undefined,
      };
    }),
  }));
}

/** 公開中の事例を並び順で返す */
export async function getPublishedWorks(): Promise<WorkCase[]> {
  const rows = await fetchPublishedCaseStudies("construction");
  return rows.map(toWorkCase);
}

/** slug から事例を1件返す。非公開・存在しない場合は undefined */
export async function getWorkBySlug(slug: string): Promise<WorkCase | undefined> {
  const work = (await getPublishedWorks()).find((w) => w.slug === slug);
  if (!work) return undefined;
  const [withProducts] = await attachEquipmentProducts([work]);
  return withProducts;
}

/** 表示する施工写真。データに6枚以上あっても5枚までに切り詰める */
export function getGalleryImages(work: WorkCase): WorkImage[] {
  return work.gallery.slice(0, MAX_GALLERY_IMAGES);
}

/** 使用美容機器をカテゴリごとにまとめる（登録順を保つ） */
export function groupEquipment(
  equipment: Equipment[],
): { category: EquipmentCategory; label: string; items: Equipment[] }[] {
  return EQUIPMENT_CATEGORIES.map((category) => ({
    category,
    label: EQUIPMENT_CATEGORY_LABEL[category],
    items: equipment.filter((e) => e.category === category),
  })).filter((g) => g.items.length > 0);
}
