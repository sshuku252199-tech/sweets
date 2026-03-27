'use client'

import { useState, useEffect } from 'react'
import RecipeSelector from './components/RecipeSelector'
import QuantityAdjuster from './components/QuantityAdjuster'
import IngredientInput from './components/IngredientInput'
import ResultsDisplay from './components/ResultsDisplay'
import RecipeForm from './components/RecipeForm'
import { Recipe, Ingredient, CalculationResponse } from '@/lib/types'
import { getRecipes } from '@/lib/supabase'

const SAMPLE_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'チョコレートケーキ',
    servings: 6,
    ingredients: [
      { name: '小麦粉', amount: 200, unit: 'g' },
      { name: 'ココアパウダー', amount: 50, unit: 'g' },
      { name: '砂糖', amount: 150, unit: 'g' },
      { name: '卵', amount: 3, unit: '個' },
      { name: 'バター', amount: 100, unit: 'g' },
      { name: 'ベーキングパウダー', amount: 5, unit: 'g' },
    ],
  },
  {
    id: '2',
    name: 'プリン',
    servings: 4,
    ingredients: [
      { name: '卵', amount: 2, unit: '個' },
      { name: '牛乳', amount: 200, unit: 'ml' },
      { name: '砂糖', amount: 50, unit: 'g' },
      { name: 'バニラエッセンス', amount: 2, unit: 'ml' },
    ],
  },
  {
    id: '3',
    name: 'クッキー',
    servings: 12,
    ingredients: [
      { name: '小麦粉', amount: 150, unit: 'g' },
      { name: 'バター', amount: 75, unit: 'g' },
      { name: '砂糖', amount: 75, unit: 'g' },
      { name: '卵', amount: 1, unit: '個' },
      { name: 'バニラエッセンス', amount: 5, unit: 'ml' },
    ],
  },
]

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>(SAMPLE_RECIPES)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(SAMPLE_RECIPES[0])
  const [targetQuantity, setTargetQuantity] = useState(6)
  const [userIngredients, setUserIngredients] = useState<Ingredient[]>([
    { name: '小麦粉', amount: 500, unit: 'g' },
    { name: 'ココアパウダー', amount: 100, unit: 'g' },
    { name: '砂糖', amount: 300, unit: 'g' },
    { name: '卵', amount: 10, unit: '個' },
    { name: 'バター', amount: 200, unit: 'g' },
    { name: 'ベーキングパウダー', amount: 20, unit: 'g' },
  ])
  const [calculationResult, setCalculationResult] = useState<CalculationResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showRecipeForm, setShowRecipeForm] = useState(false)
  const [isLoadingRecipes, setIsLoadingRecipes] = useState(true)

  // 初期化時にデータベースからレシピを取得
  useEffect(() => {
    loadRecipes()
  }, [])

  const loadRecipes = async () => {
    setIsLoadingRecipes(true)
    try {
      const dbRecipes = await getRecipes()
      if (dbRecipes && dbRecipes.length > 0) {
        setRecipes(dbRecipes)
        setSelectedRecipe(dbRecipes[0])
      }
    } catch (error) {
      console.error('Failed to load recipes:', error)
      // エラー時はサンプルレシピを使用
      setRecipes(SAMPLE_RECIPES)
      setSelectedRecipe(SAMPLE_RECIPES[0])
    } finally {
      setIsLoadingRecipes(false)
    }
  }

  const handleRecipeAdded = (newRecipe: Recipe) => {
    setRecipes([newRecipe, ...recipes])
    setSelectedRecipe(newRecipe)
    setShowRecipeForm(false)
  }

  const handleCalculate = async () => {
    if (!selectedRecipe) {
      alert('レシピを選択してください')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/recipes/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipe: selectedRecipe,
          targetServings: targetQuantity,
          userIngredients,
        }),
      })

      if (!response.ok) throw new Error('計算に失敗しました')
      const data = await response.json()
      setCalculationResult(data)
    } catch (error) {
      console.error('Calculation error:', error)
      alert('計算に失敗しました')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="space-y-8">
      {/* ヘッダー */}
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
          🧁 Sweets Recipe Calculator
        </h1>
        <p className="text-gray-600">スイーツ作りを支援するレシピ計算ツール</p>
      </div>

      {/* メインコンテンツ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 左側: 入力エリア */}
        <div className="space-y-6">
          {/* レシピ選択フォーム */}
          {showRecipeForm ? (
            <RecipeForm
              onRecipeAdded={handleRecipeAdded}
              onCancel={() => setShowRecipeForm(false)}
            />
          ) : (
            <div className="space-y-3">
              <RecipeSelector
                recipes={recipes}
                selectedRecipe={selectedRecipe}
                onRecipeSelect={setSelectedRecipe}
              />
              <button
                onClick={() => setShowRecipeForm(true)}
                className="button-secondary w-full"
              >
                ➕ 新しいレシピを追加
              </button>
            </div>
          )}

          {/* 分量調整 */}
          {selectedRecipe && !showRecipeForm && (
            <QuantityAdjuster
              recipe={selectedRecipe}
              targetQuantity={targetQuantity}
              onQuantityChange={setTargetQuantity}
            />
          )}

          {/* 材料入力 */}
          {!showRecipeForm && (
            <IngredientInput
              userIngredients={userIngredients}
              onIngredientsChange={setUserIngredients}
            />
          )}

          {/* 計算ボタン */}
          {!showRecipeForm && (
            <button
              onClick={handleCalculate}
              disabled={isLoading || !selectedRecipe}
              className="button-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '計算中...' : '計算する'}
            </button>
          )}
        </div>

        {/* 右側: 結果表示エリア */}
        <div>
          {calculationResult ? (
            <ResultsDisplay result={calculationResult} />
          ) : (
            <div className="card bg-gradient-to-br from-gray-50 to-gray-100 text-center py-12">
              <p className="text-gray-500 text-lg">
                左側の情報を入力して「計算する」ボタンをクリックしてください
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
