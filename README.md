# Sweets Recipe Calculator

スイーツ作りを支援するWebアプリ。レシピの分量自動調整、手持ち材料から作れる最大個数の計算、不足材料の算出と買い物リスト生成を実現します。

---

## 🎯 アプリ概要

主な目的は以下の3点：

1. **レシピの分量を自動調整する**
2. **手持ち材料から作れる最大個数を計算する**
3. **不足材料を算出し買い物リストを生成する**

---

## 🛠️ 技術要件

### フロントエンド
* Next.js 14+ (React)
* TypeScript
* Tailwind CSS
* リアルタイム計算表示

### バックエンド
* Next.js API Routes (TypeScript)
* Server Actions対応

### データベース
* Supabase (PostgreSQL)
* レシピ・材料・ユーザー入力管理

---

## 📊 データ構造

### Recipe（レシピ）

```json
{
  "id": "uuid",
  "name": "string",
  "servings": number,
  "ingredients": [
    {
      "name": "string",
      "amount": number,
      "unit": "string"
    }
  ],
  "created_at": "timestamp"
}
```

### UserIngredients（手持ち材料）

```json
{
  "ingredients": [
    {
      "name": "string",
      "amount": number,
      "unit": "string"
    }
  ]
}
```

---

## ✨ 必須機能

### 4.1 分量スケーリング機能

**入力**: レシピ、目標個数
**出力**: 各材料の必要量

```
scale = target_servings / recipe.servings
new_amount = original_amount * scale
```

### 4.2 最大作成可能数の計算

**入力**: レシピ、手持ち材料
**出力**: 作成可能な最大個数

**ロジック**:
1. 各材料ごとに: `possible_servings = floor(available_amount / required_amount)`
2. 最小値を取得: `max_servings = min(all possible_servings)`

### 4.3 不足材料の算出

**入力**: レシピ、目標個数、手持ち材料
**出力**: 不足材料リスト

```
required_amount = recipe_amount * scale
shortage = required_amount - available_amount
if shortage > 0 → 不足
```

### 4.4 買い物リスト生成

不足材料をJSON形式で出力

---

## 🎨 UI要件

### 画面構成
- ①レシピ入力/選択（レシピ名、基本分量、材料リスト）
- ②分量調整エリア（作りたい個数入力、計算結果表示）
- ③手持ち材料入力（材料ごとに数量入力）
- ④結果表示（最大作成可能数、不足材料、買い物リスト）

---

## 📦 プロジェクト構成

```
sweets/
├── app/
│   ├── api/
│   │   └── recipes/
│   │       ├── calculate/
│   │       │   └── route.ts
│   │       ├── max-servings/
│   │       │   └── route.ts
│   │       └── missing-ingredients/
│   │           └── route.ts
│   ├── components/
│   │   ├── RecipeSelector.tsx
│   │   ├── QuantityAdjuster.tsx
│   │   ├── IngredientInput.tsx
│   │   └── ResultsDisplay.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── lib/
│   ├── supabase.ts
│   ├── calculations.ts
│   └── types.ts
├── .env.local
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── README.md
```

---

## 🚀 セットアップ

### 前提条件
- Node.js 18+ 
- npm または pnpm
- Supabaseアカウント

### インストール

```bash
# 依存関係のインストール
npm install

# 環境変数の設定
cp .env.example .env.local
# .env.localを編集してSupabaseのキーを入力

# 開発サーバー起動
npm run dev
```

ブラウザで `http://localhost:3000` を開く

### データベース初期化

Supabase上でテーブルを作成します（SQLスクリプトは `/db/schema.sql`を参照）

---

## 📱 使用方法

1. レシピを選択または入力
2. 作りたい個数を設定
3. 手持ち材料を入力
4. 自動計算された結果を確認
   - スケーリングされた材料量
   - 最大作成可能数
   - 必要な買い物リスト

---

## 🔄 MVP 優先順位

1. ✅ 分量スケーリング
2. ✅ 最大作成可能数の計算
3. ✅ 不足材料の算出

---

## 📝 ライセンス

MIT
