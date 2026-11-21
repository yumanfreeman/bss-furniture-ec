/**
 * 施工事例データ（1店舗 = 1ページ）
 *
 * データは Supabase の case_studies（case_type = 'construction'）にあり、
 * BSS 管理画面の「施工・リフォーム事例」から追加・編集する。
 * 公開にした事例は /works の一覧と /works/[slug] の詳細ページに自動で出る。
 */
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
};

export type WorkImage = {
  src: string;
  alt: string;
};

/** 施工写真の上限。メイン1枚 + サブ2枚 */
export const MAX_GALLERY_IMAGES = 3;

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
  /** 最大 3 枚（メイン1枚 + サブ2枚）。4枚目以降は表示しない */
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

/** 公開中の事例を並び順で返す */
export async function getPublishedWorks(): Promise<WorkCase[]> {
  const rows = await fetchPublishedCaseStudies("construction");
  return rows.map(toWorkCase);
}

/** slug から事例を1件返す。非公開・存在しない場合は undefined */
export async function getWorkBySlug(slug: string): Promise<WorkCase | undefined> {
  return (await getPublishedWorks()).find((w) => w.slug === slug);
}

/** 表示する施工写真。データに4枚以上あっても3枚までに切り詰める */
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
