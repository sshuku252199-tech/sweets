'use client'

import { useState } from 'react'
import { Ingredient, Recipe } from '@/lib/types'

interface RecipeFormProps {
  onRecipeAdded: (recipe: Recipe) => void
  onCancel: () => void
}

export default function RecipeForm({ onRecipeAdded, onCancel }: RecipeFormProps) {
  const [recipeName, setRecipeName] = useState('')
  const [servings, setServings] = useState(1)
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { name: '', amount: 0, unit: 'g' },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleIngredientChange = (index: number, field: keyof Ingredient, value: any) => {
    const updated = [...ingredients]
    if (field === 'amount') {
      updated[index].amount = Math.max(0, parseFloat(value) || 0)
    } else {
      updated[index][field] = value
    }
    setIngredients(updated)
  }

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: '', amount: 0, unit: 'g' }])
  }

  const handleRemoveIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // バリデーション
    if (!recipeName.trim()) {
      setError('レシピ名を入力してください')
      return
    }

    if (servings < 1) {
      setError('分量は1以上にしてください')
      return
    }

    const filledIngredients = ingredients.filter((ing) => ing.name.trim())
    if (filledIngredients.length === 0) {
      setError('材料を最低1つ入力してください')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/recipes/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: recipeName,
          servings: parseInt(servings as any),
          ingredients: filledIngredients,
        }),
      })

      if (!response.ok) {
        throw new Error('レシピの保存に失敗しました')
      }

      const newRecipe: Recipe = await response.json()
      onRecipeAdded(newRecipe)
      setRecipeName('')
      setServings(1)
      setIngredients([{ name: '', amount: 0, unit: 'g' }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card border-2 border-pink-200">
      <h2 className="subsection-title">➕ 新しいレシピを追加</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* エラーメッセージ */}
        {error && (
          <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* レシピ名 */}
        <div>
          <label className="input-label">レシピ名 *</label>
          <input
            type="text"
            value={recipeName}
            onChange={(e) => setRecipeName(e.target.value)}
            placeholder="例: ティラミス"
            className="input-field"
          />
        </div>

        {/* 分量 */}
        <div>
          <label className="input-label">基本分量（人分・個数など） *</label>
          <input
            type="number"
            min="1"
            step="1"
            value={servings}
            onChange={(e) => setServings(parseInt(e.target.value) || 1)}
            className="input-field"
          />
        </div>

        {/* 材料 */}
        <div>
          <label className="input-label mb-2 block">材料 *</label>
          <div className="space-y-2 mb-3">
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-2 items-end">
                <input
                  type="text"
                  placeholder="材料名"
                  value={ing.name}
                  onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                  className="input-field flex-1"
                />
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  step="1"
                  value={ing.amount}
                  onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
                  className="input-field w-20"
                />
                <input
                  type="text"
                  placeholder="単位"
                  value={ing.unit}
                  onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
                  className="input-field w-16"
                />
                {ingredients.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveIngredient(idx)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                  >
                    削除
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={handleAddIngredient}
            className="button-secondary w-full"
          >
            + 材料を追加
          </button>
        </div>

        {/* ボタン */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="button-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '保存中...' : '保存'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="button-secondary flex-1"
          >
            キャンセル
          </button>
        </div>
      </form>
    </div>
  )
}
