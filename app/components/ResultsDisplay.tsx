'use client'

import { CalculationResponse } from '@/lib/types'

interface ResultsDisplayProps {
  result: CalculationResponse
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  return (
    <div className="space-y-4">
      {/* 分量スケーリング結果 */}
      <div className="card">
        <h3 className="subsection-title">📊 スケーリング結果</h3>
        <p className="text-sm text-gray-600 mb-3">
          {result.scaled.originalServings}人分 → {result.scaled.targetServings}人分
          <span className="ml-2 font-bold text-pink-600">{result.scaled.scale.toFixed(2)}x</span>
        </p>
        <div className="space-y-2">
          {result.scaled.ingredients.map((ing, idx) => (
            <div
              key={idx}
              className="flex justify-between bg-gradient-to-r from-pink-50 to-pink-100 p-2 rounded"
            >
              <span className="text-gray-700">{ing.name}</span>
              <span className="font-semibold text-pink-600">
                {ing.amount.toFixed(1)} {ing.unit}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 最大作成可能数 */}
      <div className="result-box">
        <h3 className="subsection-title">🎁 最大作成可能数</h3>
        <p className="text-2xl font-bold text-blue-700 mb-3">
          {result.maxServings.maxServings} 人分
        </p>
        <details className="text-sm text-gray-600">
          <summary className="cursor-pointer font-semibold mb-2 hover:text-gray-800">
            詳細を表示
          </summary>
          <ul className="space-y-1 mt-2 pl-4 list-disc">
            {result.maxServings.limitations.map((limit, idx) => (
              <li key={idx}>
                {limit.ingredient}: {limit.available} {limit.required} x {limit.maxServings} =
                                最大{limit.maxServings}人分可能
              </li>
            ))}
          </ul>
        </details>
      </div>

      {/* 不足材料 */}
      {result.missing.hasShortage ? (
        <div className="warning-box">
          <h3 className="subsection-title">⚠️ 不足材料</h3>
          <ul className="space-y-2">
            {result.missing.missing.map((ing, idx) => (
              <div key={idx} className="flex justify-between bg-white p-2 rounded">
                <span className="text-gray-700">{ing.name}</span>
                <span className="font-semibold text-orange-600">
                  あと {ing.amount.toFixed(1)} {ing.unit}
                </span>
              </div>
            ))}
          </ul>
        </div>
      ) : (
        <div className="success-box">
          <h3 className="subsection-title">✅ 不足材料なし</h3>
          <p className="text-gray-700">現在の材料で作成可能です！</p>
        </div>
      )}

      {/* 買い物リスト */}
      {result.shoppingList.length > 0 && (
        <div className="card bg-yellow-50 border border-yellow-200">
          <h3 className="subsection-title">📝 買い物リスト</h3>
          <pre className="bg-white p-3 rounded overflow-auto text-xs text-gray-700 max-h-64">
            {JSON.stringify(
              result.shoppingList.map((item) => ({
                name: item.name,
                amount: parseFloat(item.amount.toFixed(2)),
                unit: item.unit,
              })),
              null,
              2
            )}
          </pre>
          <button
            onClick={() => {
              const json = JSON.stringify(result.shoppingList, null, 2)
              navigator.clipboard.writeText(json)
              alert('買い物リストをコピーしました！')
            }}
            className="button-secondary w-full mt-3"
          >
            📋 コピー
          </button>
        </div>
      )}
    </div>
  )
}
