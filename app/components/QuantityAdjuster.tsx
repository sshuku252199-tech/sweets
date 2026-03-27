'use client'

import { Recipe } from '@/lib/types'

interface QuantityAdjusterProps {
  recipe: Recipe
  targetQuantity: number
  onQuantityChange: (quantity: number) => void
}

export default function QuantityAdjuster({
  recipe,
  targetQuantity,
  onQuantityChange,
}: QuantityAdjusterProps) {
  const scale = targetQuantity / recipe.servings

  return (
    <div className="card">
      <h2 className="subsection-title">🎯 分量調整</h2>

      <div className="input-group">
        <label className="input-label">
          作りたい個数 (基本: {recipe.servings}人分)
        </label>
        <input
          type="number"
          min="1"
          step="1"
          value={targetQuantity}
          onChange={(e) => onQuantityChange(Math.max(1, parseInt(e.target.value) || 1))}
          className="input-field"
        />
      </div>

      {/* スケーリング係数と調整後の材料量表示 */}
      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm font-medium text-gray-700 mb-3">
          スケーリング係数: <span className="text-blue-600 font-bold">{scale.toFixed(2)}x</span>
        </p>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-gray-700">調整後の材料量:</p>
          <ul className="grid grid-cols-1 gap-1 text-sm text-gray-600">
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex justify-between bg-white p-2 rounded">
                <span>{ing.name}</span>
                <span className="font-medium">
                  {(ing.amount * scale).toFixed(1)} {ing.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
