/**
 * Recipe Calculator - 型定義
 */

export interface Ingredient {
  name: string
  amount: number
  unit: string
}

export interface Recipe {
  id: string
  name: string
  servings: number
  ingredients: Ingredient[]
  created_at?: string
}

export interface ScaledIngredients {
  originalServings: number
  targetServings: number
  scale: number
  ingredients: Ingredient[]
}

export interface MaxServingsResult {
  maxServings: number
  limitations: {
    ingredient: string
    maxServings: number
    available: number
    required: number
  }[]
}

export interface MissingIngredients {
  missing: Ingredient[]
  hasShortage: boolean
}

export interface CalculationRequest {
  recipe: Recipe
  targetServings: number
  userIngredients: Ingredient[]
}

export interface CalculationResponse {
  scaled: ScaledIngredients
  maxServings: MaxServingsResult
  missing: MissingIngredients
  shoppingList: Ingredient[]
}
