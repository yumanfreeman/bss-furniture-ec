/**
 * Why This Product
 *
 * products.features（改行区切り text・3〜4項目）と products.description を、
 * BSS のトーンで見せる Server Component。
 *
 * - features は 1 行 = 1 項目。分割して表示するだけで、DB の内容は変更しない
 * - description は Hero に既に全文が出ている（最長55文字で line-clamp-3 に収まるため
 *   省略されない）。そのため features がある商品ではここに再掲せず、重複を避ける
 * - features が無い商品でだけ、空セクションにならないよう description を代わりに見せる
 * - features も description も無い商品では、セクションごと描画しない
 *
 * 価格・見積もりリスト・Fabric / Base には一切関与しない。
 */
export function WhyThisProduct({
  features,
  description,
}: {
  features: string | null;
  description: string | null;
}) {
  const items = (features ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const body = (description ?? "").trim();

  // データが無ければセクションごと出さない（空セクションを並べない方針）
  if (items.length === 0 && body.length === 0) return null;

  // 3項目なら3カラム、それ以外は4カラム。空セルができないようにする
  const columnClass = items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4";

  return (
    <section className="mt-24 border-t border-neutral-800/60 pt-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <p className="mb-3 text-[10px] font-medium tracking-[0.6em] text-amber-500 uppercase">
            Why This Product
          </p>
          <h2 className="text-xl font-light tracking-wider text-neutral-200">
            この一台を選ぶ理由
          </h2>
        </div>

        {items.length > 0 && (
          <ul className={`grid grid-cols-2 gap-x-8 gap-y-12 ${columnClass}`}>
            {items.map((item, i) => (
              <li key={item} className="flex flex-col gap-4 border-t border-neutral-800 pt-6">
                <span className="font-mono text-[11px] tracking-[0.25em] text-neutral-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-snug font-light tracking-[0.12em] text-neutral-100">
                  {item}
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-amber-600/50"
                />
              </li>
            ))}
          </ul>
        )}

        {items.length === 0 && body.length > 0 && (
          <p className="max-w-3xl text-sm leading-[2.1] text-neutral-400">{body}</p>
        )}
      </div>
    </section>
  );
}
