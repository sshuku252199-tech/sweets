'use client'

import { Recipe } from '@/lib/types'

interface RecipeSelectorProps {
  recipes: Recipe[]
  selectedRecipe: Recipe | null
  onRecipeSelect: (recipe: Recipe) => void
}

export default function RecipeSelector({
  recipes,
  selectedRecipe,
  onRecipeSelect,
}: RecipeSelectorProps) {
  return (
    <div className="card">
      <h2 className="subsection-title">📖 レシピを選択</h2>
      <select
        value={selectedRecipe?.id || ''}
        onChange={(e) => {
          const recipe = recipes.find((r) => r.id === e.target.value)
          if (recipe) onRecipeSelect(recipe)
        }}
        className="input-field"
      >
        <option value="">-- レシピを選択 --</option>
        {recipes.map((recipe) => (
          <option key={recipe.id} value={recipe.id}>
            {recipe.name} (基本: {recipe.servings}人分)
          </option>
        ))}
      </select>

      {/* 選択したレシピの材料表示 */}
      {selectedRecipe && (
        <div className="mt-4 p-4 bg-pink-50 rounded-lg">
          <h3 className="font-semibold text-gray-700 mb-2">
            {selectedRecipe.name} - 基本レシピ ({selectedRecipe.servings}人分)
          </h3>
          <ul className="space-y-1 text-sm text-gray-700">
            {selectedRecipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex justify-between">
                <span>{ing.name}</span>
                <span className="font-medium">
                  {ing.amount} {ing.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
