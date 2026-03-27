import { NextRequest, NextResponse } from 'next/server'
import { calculateMaxServings } from '@/lib/calculations'
import { Recipe, Ingredient } from '@/lib/types'

/**
 * POST /api/recipes/max-servings
 * 最大作成可能数を計算
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { recipe, userIngredients }: { recipe: Recipe; userIngredients: Ingredient[] } =
      body

    if (!recipe || !userIngredients) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = calculateMaxServings(recipe, userIngredients)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Max servings calculation error:', error)
    return NextResponse.json(
      { error: 'Calculation failed' },
      { status: 500 }
    )
  }
}
