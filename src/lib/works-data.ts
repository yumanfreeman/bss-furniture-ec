/**
 * 施工事例データ（1店舗 = 1ページ）
 *
 * 今回は静的データで運用する。将来 Supabase へ移す際は、この型をそのまま
 * テーブル定義に対応させられるよう、表示都合の値を型に持ち込まない構造にしている。
 *
 * 事例を追加するときは WORKS 配列に 1 件足すだけでよい。
 * /works の一覧と /works/[slug] の詳細ページは自動で増える。
 */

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

// ── 施工事例データ ────────────────────────────────────────
// ここに 1 件追加すると、一覧カードと詳細ページが自動で増える。
export const WORKS: WorkCase[] = [
  {
    slug: "osaka-sample-salon",
    storeName: "SAMPLE SALON OSAKA",
    location: "大阪・心斎橋",
    genre: "美容室",

    info: {
      areaTsubo: 17,
      seats: 6,
      shampooUnits: 2,
      openedAt: "2026年3月",
      constructionPeriod: "約40日",
    },

    hero: {
      src: "/images/hero.jpg",
      alt: "SAMPLE SALON OSAKA の店内",
    },

    gallery: [
      { src: "/images/cards/products.jpg", alt: "アーチミラーとセット面" },
      { src: "/images/cards/works.jpg", alt: "セット面とグリーン" },
      { src: "/images/cards/interior.jpg", alt: "什器とレセプションカウンター" },
    ],

    projectDetails: ["レイアウト設計", "内装デザイン", "家具選定", "施工管理"],

    equipment: [
      { code: "MR-001", name: "Luxury Mirror Station", category: "mirror" },
      { code: "MR-004", name: "Oak Mirror Station", category: "mirror" },
      { code: "AC-001", name: "Luxury Styling Chair", category: "chair" },
      { code: "FR-88019-D1", name: "Premium Chair", category: "chair" },
      { code: "SU-003", name: "Luxury Shampoo Unit", category: "shampoo" },
      { code: "RC-002", name: "Stone Reception Counter", category: "reception" },
      { code: "SF-005", name: "Waiting Sofa", category: "sofa" },
    ],

    ownerComment: {
      body: "図面の段階から什器の質感まで一緒に考えていただけたのが心強かったです。オープン後、お客様から「落ち着く」と言っていただけることが増えました。",
      name: "オーナー 様",
    },

    published: true,
    sortOrder: 1,
  },
  {
    // slug は登録時の仮名に由来する。URL 維持のため変更しない。
    slug: "osaka-shinsaibashi-salon",
    storeName: "FABLE HAIR",
    location: "大阪・心斎橋",
    genre: "美容室",

    info: {
      areaTsubo: 17,
      seats: 6,
      shampooUnits: 2,
      constructionPeriod: "約40日",
    },

    hero: {
      src: "/images/works/osaka-shinsaibashi-salon/main.jpg",
      alt: "FABLE HAIR のシャンプーブース",
    },

    gallery: [
      {
        src: "/images/works/osaka-shinsaibashi-salon/main.jpg",
        alt: "シャンプーブース",
      },
      {
        src: "/images/works/osaka-shinsaibashi-salon/gallery-01.jpg",
        alt: "セット面・店内全景",
      },
      {
        src: "/images/works/osaka-shinsaibashi-salon/gallery-02.jpg",
        alt: "セット面・ミラー・収納エリア",
      },
    ],

    projectDetails: [
      "レイアウト設計",
      "内装デザイン",
      "美容家具選定",
      "設備レイアウト",
      "施工管理",
    ],

    // 正式な商品コードが未確認のため、推測では登録しない。
    equipment: [],

    // 正式なオーナーコメントが未取得のため未掲載とする。

    published: true,
    sortOrder: 2,
  },
  {
    slug: "melry-anex",
    storeName: "Merly ANNEX",
    location: "大阪・心斎橋",
    genre: "美容室",

    info: {
      areaTsubo: 45,
      seats: 14,
      shampooUnits: 5,
      constructionPeriod: "約50日",
    },

    hero: {
      src: "/images/works/melry-anex/hero.jpg",
      alt: "Merly ANNEX のセット面",
    },

    gallery: [
      { src: "/images/works/melry-anex/gallery-01.jpg", alt: "レセプションカウンター" },
      { src: "/images/works/melry-anex/gallery-02.jpg", alt: "窓側のセット面" },
      { src: "/images/works/melry-anex/gallery-03.jpg", alt: "シャンプーブース" },
    ],

    projectDetails: [
      "レイアウト設計",
      "内装デザイン",
      "家具レイアウト",
      "美容設備導入",
      "施工管理",
    ],

    // 商品コードが未登録のため、推測では登録しない。
    equipment: [],
    equipmentNote: "確認中",

    // 正式なオーナーコメントが未取得のため未掲載とする。

    published: true,
    sortOrder: 3,
  },
  {
    slug: "lia-hair-salon",
    storeName: "Lia hair salon",
    location: "大阪・天神橋6丁目",
    genre: "美容室",

    info: {
      areaTsubo: 15,
      seats: 3,
      shampooUnits: 2,
      constructionPeriod: "約45日",
    },

    hero: {
      src: "/images/works/lia-hair-salon/hero.jpg",
      alt: "Lia hair salon のセット面",
    },

    gallery: [
      { src: "/images/works/lia-hair-salon/gallery-01.jpg", alt: "シャンプーブース" },
      { src: "/images/works/lia-hair-salon/gallery-02.jpg", alt: "受付へ続く廊下" },
      { src: "/images/works/lia-hair-salon/gallery-03.jpg", alt: "パウダールーム" },
    ],

    projectDetails: [
      "レイアウト設計",
      "内装デザイン",
      "家具レイアウト",
      "美容設備導入",
      "施工管理",
    ],

    // 商品コードが未登録のため、推測では登録しない。
    equipment: [],
    equipmentNote: "確認中",

    published: true,
    sortOrder: 4,
  },
  {
    slug: "pada-tenroku",
    storeName: "PADA 天六店",
    location: "大阪・天神橋6丁目",
    genre: "美容室",

    info: {
      areaTsubo: 15,
      seats: 4,
      shampooUnits: 2,
      constructionPeriod: "約40日",
    },

    hero: {
      src: "/images/works/pada-tenroku/hero.jpg",
      alt: "PADA 天六店 のセット面",
    },

    gallery: [
      { src: "/images/works/pada-tenroku/gallery-01.jpg", alt: "シャンプーエリア" },
      { src: "/images/works/pada-tenroku/gallery-02.jpg", alt: "受付・レセプション" },
    ],

    projectDetails: [
      "レイアウト設計",
      "内装デザイン",
      "家具レイアウト",
      "美容設備導入",
      "施工管理",
    ],

    // 商品コードが未登録のため、推測では登録しない。
    equipment: [],
    equipmentNote: "確認中",

    // 正式なオーナーコメントが未取得のため未掲載とする。

    published: true,
    sortOrder: 5,
  },
];

// ── 取得ヘルパー ──────────────────────────────────────────

/** 公開中の事例を並び順で返す */
export function getPublishedWorks(): WorkCase[] {
  return WORKS.filter((w) => w.published).sort(
    (a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

/** slug から事例を1件返す。非公開・存在しない場合は undefined */
export function getWorkBySlug(slug: string): WorkCase | undefined {
  return WORKS.find((w) => w.slug === slug && w.published);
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
