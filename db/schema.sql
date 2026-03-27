-- Supabase Database Schema for Sweets Recipe Calculator

-- Recipes Table
CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  servings INTEGER NOT NULL CHECK (servings > 0),
  ingredients JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_recipes_created_at ON recipes(created_at DESC);
CREATE INDEX idx_recipes_name ON recipes(name);

-- RLS (Row Level Security) - Allow all to read
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON recipes
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users" ON recipes
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Sample data (optional)
INSERT INTO recipes (name, servings, ingredients) VALUES
(
  'チョコレートケーキ',
  6,
  '[
    {"name": "小麦粉", "amount": 200, "unit": "g"},
    {"name": "ココアパウダー", "amount": 50, "unit": "g"},
    {"name": "砂糖", "amount": 150, "unit": "g"},
    {"name": "卵", "amount": 3, "unit": "個"},
    {"name": "バター", "amount": 100, "unit": "g"},
    {"name": "ベーキングパウダー", "amount": 5, "unit": "g"}
  ]'
),
(
  'プリン',
  4,
  '[
    {"name": "卵", "amount": 2, "unit": "個"},
    {"name": "牛乳", "amount": 200, "unit": "ml"},
    {"name": "砂糖", "amount": 50, "unit": "g"},
    {"name": "バニラエッセンス", "amount": 2, "unit": "ml"}
  ]'
),
(
  'クッキー',
  12,
  '[
    {"name": "小麦粉", "amount": 150, "unit": "g"},
    {"name": "バター", "amount": 75, "unit": "g"},
    {"name": "砂糖", "amount": 75, "unit": "g"},
    {"name": "卵", "amount": 1, "unit": "個"},
    {"name": "バニラエッセンス", "amount": 5, "unit": "ml"}
  ]'
);
