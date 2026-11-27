/**
 * リフォーム事例データ（1店舗 = 1ページ）
 *
 * 既存サロンの改装事例を Before / After 中心に見せる。
 * 新築・新規開業の施工事例（src/lib/works-data.ts）とは別管理にしている。
 *
 * データは Supabase の case_studies（case_type = 'renovation'）にあり、
 * BSS 管理画面の「施工・リフォーム事例」から追加・編集する。
 * 公開にした事例は /renovation の一覧と /renovation/[slug] の詳細ページに自動で出る。
 */
import {
  caseImageSrc,
  fetchPublishedCaseStudies,
  sortedImages,
  type CaseStudyImageRow,
  type CaseStudyRow,
} from "@/lib/case-studies-db";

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

  /** 1組目の Before / After（一覧カードなどで使う） */
  before: RenovationImage;
  after: RenovationImage;
  /** Before / After の全ペア。登録順に Before と After を 1 枚ずつ組にする */
  pairs: { before: RenovationImage; after: RenovationImage }[];
  /** 表紙写真（管理画面で「表紙」にした写真）。未設定なら After を使う */
  cover?: RenovationImage;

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

// ── リフォーム事例データ（Supabase から取得） ───────────────
// 事例の追加・編集・写真の差し替えは BSS 管理画面の「施工・リフォーム事例」で行う。

/** Before / After の両方がそろっている事例だけをサイトに出す */
function toRenovationCase(row: CaseStudyRow): RenovationCase | null {
  const images = sortedImages(row);
  const toImage = (i: CaseStudyImageRow): RenovationImage => ({
    src: caseImageSrc(i.storage_path),
    alt: i.caption ?? row.title,
  });
  // ビフォーとアフターを登録順に 1 枚ずつ組にする（ビフォー1↔アフター1、ビフォー2↔アフター2 …）
  const befores = images.filter((i) => i.image_role === "before");
  const afters = images.filter((i) => i.image_role === "after");
  const pairCount = Math.min(befores.length, afters.length);
  if (pairCount === 0) return null;
  const pairs = Array.from({ length: pairCount }, (_, n) => ({
    before: toImage(befores[n]),
    after: toImage(afters[n]),
  }));
  const cover = images.find((i) => i.image_role === "cover");

  return {
    slug: row.slug ?? "",
    storeName: row.title,
    prefecture: row.area ?? "",
    areaTsubo: row.area_tsubo == null ? undefined : Number(row.area_tsubo),
    period: row.construction_period ?? undefined,
    scope: row.scope ?? undefined,
    openedDuringWork: row.opened_during_work ?? undefined,
    before: pairs[0].before,
    after: pairs[0].after,
    pairs,
    cover: cover ? toImage(cover) : undefined,
    photos: images.filter((i) => i.image_role === "gallery").map(toImage),
    renovationItems: row.renovation_items ?? [],
    improvements: row.improvements ?? [],
    published: true,
    sortOrder: row.sort_order,
  };
}

// ── 取得ヘルパー ──────────────────────────────────────────

/** 公開中の事例を並び順で返す */
export async function getPublishedRenovations(): Promise<RenovationCase[]> {
  const rows = await fetchPublishedCaseStudies("renovation");
  return rows.map(toRenovationCase).filter((r): r is RenovationCase => r !== null);
}

/** slug から事例を1件返す。非公開・存在しない場合は undefined */
export async function getRenovationBySlug(slug: string): Promise<RenovationCase | undefined> {
  return (await getPublishedRenovations()).find((r) => r.slug === slug);
}

/** 表示する施工写真。データに4枚以上あっても3枚までに切り詰める */
export function getRenovationPhotos(item: RenovationCase): RenovationImage[] {
  return item.photos.slice(0, MAX_RENOVATION_PHOTOS);
}

/** 表示する改善ポイント。4項目以上あっても3項目までに切り詰める */
export function getImprovements(item: RenovationCase): string[] {
  return item.improvements.slice(0, MAX_IMPROVEMENTS);
}
