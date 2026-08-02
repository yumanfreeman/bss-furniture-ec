/**
 * リフォーム事例データ（1店舗 = 1ページ）
 *
 * 既存サロンの改装事例を Before / After 中心に見せる。
 * 新築・新規開業の施工事例（src/lib/works-data.ts）とは別管理にしている。
 *
 * 事例を追加するときは RENOVATIONS 配列に 1 件足すだけでよい。
 * /renovation の一覧と /renovation/[slug] の詳細ページは自動で増える。
 */

export type RenovationImage = {
  src: string;
  alt: string;
};

/** 施工写真の上限 */
export const MAX_RENOVATION_PHOTOS = 3;
/** 改善ポイントの上限 */
export const MAX_IMPROVEMENTS = 3;

export type RenovationCase = {
  /** URL に使う。/renovation/{slug} */
  slug: string;

  storeName: string;
  /** 都道府県。市区名まで含めてもよい */
  prefecture: string;

  /** 広さ（坪） */
  areaTsubo?: number;
  /** 工期。例: "約10日" */
  period?: string;
  /** 改修範囲。例: "受付・セット面・照明" */
  scope?: string;
  /**
   * 営業しながら施工したか。
   * true=営業しながら / false=休業して施工 / 未設定=表示しない
   */
  openedDuringWork?: boolean;

  before: RenovationImage;
  after: RenovationImage;

  /** 施工写真。最大 3 枚。4枚目以降は表示しない */
  photos: RenovationImage[];

  /** リフォーム内容。説明文は付けず、短い項目名だけ */
  renovationItems: string[];
  /** 改善ポイント。最大 3 項目 */
  improvements: string[];

  /** 公開状態。false の事例は一覧にも詳細にも出さない */
  published: boolean;
  /** 一覧の並び順。小さいほど先。未設定は最後 */
  sortOrder?: number;
};

// ── リフォーム事例データ ──────────────────────────────────
export const RENOVATIONS: RenovationCase[] = [
  {
    slug: "sample-salon-renovation",
    storeName: "SAMPLE SALON",
    prefecture: "大阪府",

    areaTsubo: 30,
    period: "約10日",
    scope: "受付・セット面・照明・床",
    openedDuringWork: true,

    // Before / After は同じアングルで撮影した2枚を使う
    before: {
      src: "/images/renovation/sample-salon-renovation/before.jpg",
      alt: "改装前のセット面",
    },
    after: {
      src: "/images/renovation/sample-salon-renovation/after.jpg",
      alt: "改装後のセット面",
    },

    // 改装後の写真は現状1枚のみ。追加でき次第 after-02 以降を足す
    photos: [
      { src: "/images/renovation/sample-salon-renovation/after-01.jpg", alt: "改装後のセット面" },
    ],

    renovationItems: ["受付改修", "セット面変更", "照明交換", "壁・床張替え", "家具入替え"],

    improvements: ["動線改善", "席数の最適化", "高級感の向上"],

    published: true,
    sortOrder: 1,
  },
];

// ── 取得ヘルパー ──────────────────────────────────────────

/** 公開中の事例を並び順で返す */
export function getPublishedRenovations(): RenovationCase[] {
  return RENOVATIONS.filter((r) => r.published).sort(
    (a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

/** slug から事例を1件返す。非公開・存在しない場合は undefined */
export function getRenovationBySlug(slug: string): RenovationCase | undefined {
  return RENOVATIONS.find((r) => r.slug === slug && r.published);
}

/** 表示する施工写真。データに4枚以上あっても3枚までに切り詰める */
export function getRenovationPhotos(item: RenovationCase): RenovationImage[] {
  return item.photos.slice(0, MAX_RENOVATION_PHOTOS);
}

/** 表示する改善ポイント。4項目以上あっても3項目までに切り詰める */
export function getImprovements(item: RenovationCase): string[] {
  return item.improvements.slice(0, MAX_IMPROVEMENTS);
}
