import { NextRequest, NextResponse } from 'next/server'
import { calculateMissingIngredients } from '@/lib/calculations'
import { Recipe, Ingredient } from '@/lib/types'

/**
 * POST /api/recipes/missing-ingredients
 * 不足材料を計算
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { recipe, targetServings, userIngredients }: {
      recipe: Recipe
      targetServings: number
      userIngredients: Ingredient[]
    } = body

    if (!recipe || !targetServings || !userIngredients) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = calculateMissingIngredients(recipe, targetServings, userIngredients)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Missing ingredients calculation error:', error)
    return NextResponse.json(
      { error: 'Calculation failed' },
      { status: 500 }
    )
  }
}
