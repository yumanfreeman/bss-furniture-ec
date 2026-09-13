# ⚠️ BSSブランドルール（最優先・変更禁止）

**正式ロゴは `public/logo.png`（BSS Beauty Salon Suppliers）のみ使用する。**

- 対象: ECサイト全ページ / ヘッダー / OGP / メール / PDF
- `public/logo.png` 以外のロゴを使用・提案・復元してはいけない
- Lash Supplier のロゴ・名称・画像・ブランドを表示・提案・復元してはいけない
- ロゴが変わっていた場合は不具合として `public/logo.png` へ戻す
- **このルールは他のすべての実装指示より優先する**

## AI施工イメージ（usage画像）運用方針

- AI生成画像には **BSSロゴ・文字を一切含めない**（AI生成ではロゴが崩れるため）
- usage画像は **商品と空間のみ**（ロゴなし・文字なし）で登録する
- ロゴ表示が必要な箇所は、画像そのものにではなく **ECサイト側またはPDF側で正式 `logo.png` をオーバーレイ・レイアウト配置** して対応する

### 対象テイスト（1商品につき6種固定）

1. Luxury Black & Gold
2. Hotel Like
3. Korean Premium
4. Modern Minimal
5. Natural Luxury
6. West Coast

### ファイル名ルール（ローカル管理用。ストレージ側はアップロード時にUUIDへ自動リネームされるため表示には影響しない）

```
{商品SKU}_usage_luxury-black-gold.jpg
{商品SKU}_usage_hotel-like.jpg
{商品SKU}_usage_korean-premium.jpg
{商品SKU}_usage_modern-minimal.jpg
{商品SKU}_usage_natural-luxury.jpg
{商品SKU}_usage_west-coast.jpg
```

例（JS-12GD）: `JS-12GD_usage_luxury-black-gold.jpg` など。

### alt_textルール

```
{商品SKU} 設置イメージ（Luxury Black & Gold）
{商品SKU} 設置イメージ（Hotel Like）
{商品SKU} 設置イメージ（Korean Premium）
{商品SKU} 設置イメージ（Modern Minimal）
{商品SKU} 設置イメージ（Natural Luxury）
{商品SKU} 設置イメージ（West Coast）
```

### 重要ルール

- 6スタイルが1枚にまとまった合成画像は、usage画像として使わない（**1画像 = 1スタイル**、1商品につきusage画像6枚を個別登録）
- Worksページ・Aboutページは `image_type='usage'` の全商品横断クエリで自動反映されるため、商品詳細に登録すれば追加作業なしで両ページにも反映される
- AI生成時はロゴ・文字・看板を画像内に入れない
- 正式BSSロゴはAI画像に直接描かせない。必要な場合はEC/PDF側で正式 `logo.png` を配置する
- 商品の形状・色・比率はできる限り維持し、空間演出のみ6スタイルで変える

### 登録運用手順（JS-12GDを基準商品として運用開始）

1. JS-12GDについて、上記6スタイルのAI施工イメージを1枚ずつ制作する（6枚合成の1枚にはしない）
2. bss-admin `/admin/products` でJS-12GDの商品編集画面を開く
3. ImageManagerの「アップロードする画像のタイプ」を「使用イメージ」に切り替える
4. 6枚をまとめて選択しアップロード（ファイル名ルールに沿って命名しておくと取り違え防止になる）
5. 各画像のalt_text欄に上記ルールでテキストを入力（フォーカスを外すと自動保存）
6. 商品詳細ページ（`/products/{カテゴリslug}/js-12gd`）・`/works`・`/about` で表示を確認する
7. JS-12GDでの運用を確認できたら、同じ手順を他商品にも展開する

# BSS EC サイト（bss-furniture-ec）

## プロジェクト概要

セット椅子・シャンプー台・ミラー・ワゴン等の美容器具を扱うECサイト（公開向け）。

## システム構成

- フレームワーク: Next.js 16（App Router）
- DB: Supabase（anon key のみ使用・secret key 不使用）
- スタイル: Tailwind CSS v4
- デザイン: 黒×ゴールド（高級感）

## 重要ルール

- **secret key は使わない**（anon key で安全に insert できる RLS 設計）
- **Lash Supplier 側のデータ・画面は触らない**
- BSS商品フィルター: `.not("category_id", "is", null)`（eyelash商品は category_id = null）
- 全ページに `export const dynamic = "force-dynamic"` が必要
- `createClient()` は同期（ブラウザクライアント）
