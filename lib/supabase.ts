/**
 * Supabase Client設定
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase URL or Key is missing. Some features may not work.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * レシピを取得する
 */
export async function getRecipes() {
  try {
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Failed to fetch recipes:', error)
    return []
  }
}

/**
 * レシピをIDで取得
 */
export async function getRecipeById(id: string) {
  try {
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Failed to fetch recipe:', error)
    return null
  }
}

/**
 * 新しいレシピを作成
 */
export async function createRecipe(recipe: any) {
  try {
    const { data, error } = await supabase
      .from('recipes')
      .insert([recipe])
      .select()

    if (error) throw error
    return data?.[0] || null
  } catch (error) {
    console.error('Failed to create recipe:', error)
    return null
  }
}
