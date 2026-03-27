'use client'

import { Ingredient } from '@/lib/types'

interface IngredientInputProps {
  userIngredients: Ingredient[]
  onIngredientsChange: (ingredients: Ingredient[]) => void
}

export default function IngredientInput({
  userIngredients,
  onIngredientsChange,
}: IngredientInputProps) {
  const handleIngredientChange = (index: number, field: keyof Ingredient, value: any) => {
    const updated = [...userIngredients]
    if (field === 'amount') {
      updated[index].amount = Math.max(0, parseFloat(value) || 0)
    } else {
      updated[index][field] = value
    }
    onIngredientsChange(updated)
  }

  const handleRemove = (index: number) => {
    onIngredientsChange(userIngredients.filter((_, i) => i !== index))
  }

  const handleAdd = () => {
    onIngredientsChange([...userIngredients, { name: '', amount: 0, unit: 'g' }])
  }

  return (
    <div className="card">
      <h2 className="subsection-title">🛒 手持ち材料を入力</h2>

      <div className="space-y-3">
        {userIngredients.map((ingredient, idx) => (
          <div key={idx} className="flex gap-2 items-end">
            <input
              type="text"
              placeholder="材料名"
              value={ingredient.name}
              onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
              className="input-field flex-1"
            />
            <input
              type="number"
              placeholder="0"
              min="0"
              step="1"
              value={ingredient.amount}
              onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
              className="input-field w-24"
            />
            <input
              type="text"
              placeholder="単位"
              value={ingredient.unit}
              onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
              className="input-field w-20"
            />
            <button
              onClick={() => handleRemove(idx)}
              className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
            >
              削除
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="mt-4 button-secondary w-full"
      >
        + 材料を追加
      </button>
    </div>
  )
}
