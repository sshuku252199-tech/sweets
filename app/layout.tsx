import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sweets Recipe Calculator',
  description: 'スイーツ作りを支援するレシピ計算アプリ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-gradient-to-br from-pink-50 to-blue-50 min-h-screen">
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </body>
    </html>
  )
}
