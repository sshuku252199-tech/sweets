/**
 * Recipe Calculator - 計算ロジック集
 */

import { Ingredient, Recipe, ScaledIngredients, MaxServingsResult, MissingIngredients } from './types'

/**
 * 分量をスケーリングする
 * @param recipe レシピ
 * @param targetServings 目標個数
 * @returns スケーリングされた材料
 */
export function scaleRecipe(recipe: Recipe, targetServings: number): ScaledIngredients {
  if (targetServings <= 0) {
    throw new Error('Target servings must be greater than 0')
  }

  const scale = targetServings / recipe.servings
  
  const scaledIngredients = recipe.ingredients.map((ingredient) => ({
    name: ingredient.name,
    amount: ingredient.amount * scale,
    unit: ingredient.unit,
  }))

  return {
    originalServings: recipe.servings,
    targetServings,
    scale,
    ingredients: scaledIngredients,
  }
}

/**
 * 最大作成可能数を計算する
 * @param recipe レシピ
 * @param userIngredients 手持ち材料
 * @returns 最大作成可能数と詳細情報
 */
export function calculateMaxServings(
  recipe: Recipe,
  userIngredients: Ingredient[]
): MaxServingsResult {
  const limitations: { ingredient: string; maxServings: number; available: number; required: number }[] = []

  // 各材料ごとに最大個数を計算
  const maxServingsPerIngredient = recipe.ingredients.map((recipeIngredient) => {
    const userIngredient = userIngredients.find(
      (ui) => ui.name.toLowerCase() === recipeIngredient.name.toLowerCase()
    )

    const available = userIngredient?.amount ?? 0
    const required = recipeIngredient.amount
    const maxServings = required > 0 ? Math.floor(available / required) : 0

    limitations.push({
      ingredient: recipeIngredient.name,
      maxServings,
      available,
      required,
    })

    return maxServings
  })

  // 最小値が最大作成可能数
  const maxServings = Math.min(...maxServingsPerIngredient)

  return {
    maxServings: Math.max(0, maxServings),
    limitations,
  }
}

/**
 * 不足材料を計算する
 * @param recipe レシピ
 * @param targetServings 目標個数
 * @param userIngredients 手持ち材料
 * @returns 不足材料リスト
 */
export function calculateMissingIngredients(
  recipe: Recipe,
  targetServings: number,
  userIngredients: Ingredient[]
): MissingIngredients {
  if (targetServings <= 0) {
    return { missing: [], hasShortage: false }
  }

  const scale = targetServings / recipe.servings
  const missing: Ingredient[] = []

  recipe.ingredients.forEach((recipeIngredient) => {
    const required = recipeIngredient.amount * scale
    const userIngredient = userIngredients.find(
      (ui) => ui.name.toLowerCase() === recipeIngredient.name.toLowerCase()
    )
    const available = userIngredient?.amount ?? 0

    if (available < required) {
      missing.push({
        name: recipeIngredient.name,
        amount: Math.max(0, required - available),
        unit: recipeIngredient.unit,
      })
    }
  })

  return {
    missing,
    hasShortage: missing.length > 0,
  }
}

/**
 * ショッピングリストを生成する
 * @param missing 不足材料
 * @returns 買い物リストのJSON
 */
export function generateShoppingList(missing: Ingredient[]): string {
  return JSON.stringify(
    missing.map((item) => ({
      name: item.name,
      amount: parseFloat(item.amount.toFixed(2)),
      unit: item.unit,
    })),
    null,
    2
  )
}
