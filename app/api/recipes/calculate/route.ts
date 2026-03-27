import { NextRequest, NextResponse } from 'next/server'
import {
  scaleRecipe,
  calculateMaxServings,
  calculateMissingIngredients,
} from '@/lib/calculations'
import { CalculationRequest, CalculationResponse } from '@/lib/types'

/**
 * POST /api/recipes/calculate
 * 全ての計算を実行
 */
export async function POST(request: NextRequest) {
  try {
    const body: CalculationRequest = await request.json()

    const { recipe, targetServings, userIngredients } = body

    if (!recipe || !targetServings || !userIngredients) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // 計算実行
    const scaled = scaleRecipe(recipe, targetServings)
    const maxServings = calculateMaxServings(recipe, userIngredients)
    const missing = calculateMissingIngredients(recipe, targetServings, userIngredients)

    const response: CalculationResponse = {
      scaled,
      maxServings,
      missing,
      shoppingList: missing.missing,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Calculation error:', error)
    return NextResponse.json(
      { error: 'Calculation failed' },
      { status: 500 }
    )
  }
}
