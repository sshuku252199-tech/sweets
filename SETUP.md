# 🚀 Sweets Recipe Calculator - セットアップガイド

## 📋 前提条件

- **Node.js**: 18 以上
- **npm** または **pnpm**: パッケージマネージャー
- **Supabaseアカウント**: https://supabase.com（無料プランで十分）
- **Gitクライアント**（オプション）

---

## 🔧 インストール手順

### 1️⃣ 依存関係のインストール

```bash
# npm を使用する場合
npm install

# または pnpm を使用する場合
pnpm install
```

### 2️⃣ 環境変数の設定

```bash
# .env.example をコピー
cp .env.example .env.local
```

`.env.local` を開いて、以下の情報を入力してください：

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
DATABASE_URL=postgresql://...
```

> **Supabaseキーの取得方法:**
> 1. https://app.supabase.com でログイン
> 2. プロジェクトを選択
> 3. **Settings > API** から **Project URL** と **anon public key** をコピー

---

### 3️⃣ データベースのセットアップ

#### Supabase SQL Editor を使用

1. Supabase ダッシュボード > **SQL Editor**
2. **New Query** をクリック
3. [db/schema.sql](db/schema.sql) の内容をコピー＆ペースト
4. **Run** をクリック

#### または、SQL ファイルをインポート

```sql
-- db/schema.sql の全内容
```

### 4️⃣ 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開く

---

## 📝 使用方法

### 基本的な操作フロー

```
1. レシピを選択 → 2. 作りたい個数を入力 → 3. 手持ち材料を入力 → 4. 計算ボタン
```

### 計算結果

- **スケーリング結果**: 指定個数に応じた材料量
- **最大作成可能数**: 手持ち材料で作れる最大個数
- **不足材料**: 現在の材料で足りない材料
- **買い物リスト**: 購入すべき材料の一覧（JSON形式で出力可）

---

## 📁 ディレクトリ構造

```
sweets/
├── app/
│   ├── api/                      # API エンドポイント
│   │   └── recipes/
│   │       ├── calculate/        # 全ての計算を実行
│   │       ├── max-servings/     # 最大個数の計算
│   │       └── missing-ingredients/ # 不足材料の計算
│   ├── components/               # React コンポーネント
│   │   ├── RecipeSelector.tsx
│   │   ├── QuantityAdjuster.tsx
│   │   ├── IngredientInput.tsx
│   │   └── ResultsDisplay.tsx
│   ├── layout.tsx               # ルートレイアウト
│   ├── page.tsx                 # メインページ
│   └── globals.css              # グローバルスタイル
├── lib/
│   ├── types.ts                 # TypeScript型定義
│   ├── calculations.ts          # 計算ロジック
│   └── supabase.ts              # Supabaseクライアント
├── db/
│   └── schema.sql               # データベーススキーマ
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
├── .env.example
├── .gitignore
└── README.md
```

---

## 🔄 API エンドポイント

### POST /api/recipes/calculate

全ての計算を実行します。

**リクエスト例:**

```json
{
  "recipe": {
    "id": "1",
    "name": "チョコレートケーキ",
    "servings": 6,
    "ingredients": [
      { "name": "小麦粉", "amount": 200, "unit": "g" },
      { "name": "卵", "amount": 3, "unit": "個" }
    ]
  },
  "targetServings": 12,
  "userIngredients": [
    { "name": "小麦粉", "amount": 500, "unit": "g" },
    { "name": "卵", "amount": 10, "unit": "個" }
  ]
}
```

**レスポンス例:**

```json
{
  "scaled": {
    "originalServings": 6,
    "targetServings": 12,
    "scale": 2,
    "ingredients": [
      { "name": "小麦粉", "amount": 400, "unit": "g" },
      { "name": "卵", "amount": 6, "unit": "個" }
    ]
  },
  "maxServings": {
    "maxServings": 2,
    "limitations": [...]
  },
  "missing": {
    "missing": [],
    "hasShortage": false
  },
  "shoppingList": []
}
```

---

## 🧮 計算ロジック

### 分量スケーリング
```
新しい量 = 元の量 × (目標個数 ÷ 基本個数)
```

### 最大作成可能数
```
各材料ごと: 作成可能数 = 手持ち量 ÷ 必要量 (端数切り下げ)
最終値: 全材料の最小値
```

### 不足材料
```
必要量 = レシピ量 × スケール
不足量 = max(0, 必要量 - 手持ち量)
```

---

## 🎨 カスタマイズ

### レシピを追加

[app/page.tsx](app/page.tsx) の `SAMPLE_RECIPES` に追加：

```typescript
const SAMPLE_RECIPES: Recipe[] = [
  {
    id: '4',
    name: 'あなたのレシピ',
    servings: 6,
    ingredients: [
      { name: '材料1', amount: 100, unit: 'g' },
      // ...
    ],
  },
  // ...
]
```

または Supabase から動的ロード：

```typescript
const recipes = await getRecipes()
```

### スタイルをカスタマイズ

- **Tailwind CSS**: [tailwind.config.ts](tailwind.config.ts)
- **グローバルスタイル**: [app/globals.css](app/globals.css)

---

## 🐛 トラブルシューティング

### 環境変数がロードされない

1. `.env.local` が存在することを確認
2. 開発サーバーを再起動 (`Ctrl + C` → `npm run dev`)
3. 値に半角スペースがないか確認

### Supabase接続エラー

1. **URL とキーが正しいか確認**
2. **ネットワーク接続を確認**
3. Supabaseコンソールでプロジェクトが有効か確認

### データベースが空

[db/schema.sql](db/schema.sql) を実行してサンプルデータを追加

---

## 📦 ビルドと本番環境

### 本番用ビルド

```bash
npm run build
npm start
```

### デプロイ（Vercel推奨）

1. GitHub リポジトリにプッシュ
2. https://vercel.com でインポート
3. 環境変数を設定
4. デプロイ完了

---

## 📚 使用ライブラリ

- **Next.js 14**: フルスタックフレームワーク
- **React 18**: UI ライブラリ
- **TypeScript**: 静的型付け
- **Tailwind CSS**: ユーティリティCSSフレームワーク
- **Supabase**: バックエンド・データベース

---

## 📄 ライセンス

MIT

---

## 🆘 サポート

問題が発生した場合：

1. [GitHub Issues](#) でレポート
2. Supabase ドキュメント: https://supabase.com/docs
3. Next.js ドキュメント: https://nextjs.org/docs

---

**Happy Baking! 🧁**
