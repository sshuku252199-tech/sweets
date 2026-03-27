import { createRecipe } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, servings, ingredients } = await req.json()

    // バリデーション
    if (!name || !servings || !ingredients || ingredients.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request data' },
        { status: 400 }
      )
    }

    // Supabaseにレシピを保存
    const newRecipe = await createRecipe({
      name,
      servings: parseInt(servings),
      ingredients,
    })

    if (!newRecipe) {
      return NextResponse.json(
        { error: 'Failed to save recipe' },
        { status: 500 }
      )
    }

    return NextResponse.json(newRecipe)
  } catch (error) {
    console.error('Error creating recipe:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
