/**
 * 施工事例・リフォーム事例を Supabase（case_studies / case_study_images）から読む共通処理。
 * 事例は BSS 管理画面（/admin/case-studies）で追加・編集する。
 * anon key では visibility = 'public' の事例とその写真しか読めない（RLS）。
 */
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export type CaseStudyRow = {
  id: string;
  case_type: "construction" | "renovation";
  slug: string | null;
  title: string;
  area: string | null;
  genre: string | null;
  area_tsubo: number | null;
  seats: number | null;
  shampoo_units: number | null;
  opened_at: string | null;
  construction_period: string | null;
  project_details: string[] | null;
  equipment: { code?: string; name?: string; category?: string }[] | null;
  equipment_note: string | null;
  owner_comment: string | null;
  owner_name: string | null;
  scope: string | null;
  opened_during_work: boolean | null;
  renovation_items: string[] | null;
  improvements: string[] | null;
  sort_order: number;
  case_study_images: CaseStudyImageRow[] | null;
};

export type CaseStudyImageRow = {
  storage_path: string;
  image_role: "cover" | "before" | "after" | "gallery";
  caption: string | null;
  sort_order: number;
};

const BUCKET = "case-study-images";

/**
 * 写真の URL。
 * - "/images/..." … 移行前からサイトの public/ に置いてある写真
 * - "http..."     … そのまま
 * - それ以外     … ストレージ（管理画面からアップロードした写真）
 */
export function caseImageSrc(path: string): string {
  if (path.startsWith("/") || path.startsWith("http")) return path;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
}

export function sortedImages(row: CaseStudyRow): CaseStudyImageRow[] {
  return (row.case_study_images ?? []).slice().sort((a, b) => a.sort_order - b.sort_order);
}

/** 公開中の事例を種類ごとに取得（同じリクエスト内では1回だけ問い合わせる） */
export const fetchPublishedCaseStudies = cache(
  async (caseType: "construction" | "renovation"): Promise<CaseStudyRow[]> => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("case_studies")
      .select("*, case_study_images(storage_path, image_role, caption, sort_order)")
      .eq("case_type", caseType)
      .eq("visibility", "public")
      .not("slug", "is", null)
      .order("sort_order")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("[case_studies] fetch failed:", error.message);
      return [];
    }
    return (data ?? []) as CaseStudyRow[];
  },
);
