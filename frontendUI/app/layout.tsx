import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'STS Indonesia',
  description: 'Semantic Textual Similarity untuk teks Bahasa Indonesia',
}

const navItems = [
  { href: '/',           label: 'Prediksi',       icon: '⌖' },
  { href: '/dataset',    label: 'Dataset',         icon: '⊞' },
  { href: '/evaluation', label: 'Evaluasi Model',  icon: '◈' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-56 shrink-0 border-r border-gray-200 bg-white flex flex-col">
            <div className="px-5 py-4 border-b border-gray-100">
              <div className="text-sm font-semibold text-gray-900">STS Indonesia</div>
              <div className="text-xs text-gray-400 mt-0.5">Semantic Textual Similarity</div>
            </div>
            <nav className="flex-1 py-3">
              <div className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gray-300">Menu</div>
              {navItems.map(({ href, label, icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <span className="text-base">{icon}</span> {label}
                </Link>
              ))}
            </nav>
            <div className="px-4 py-4 border-t border-gray-100">
              <div className="rounded-md bg-gray-50 border border-gray-100 px-2.5 py-2 text-xs text-gray-400 leading-relaxed">
                paraphrase-multilingual<br />MiniLM-L12-v2
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 flex flex-col min-w-0">
            <main className="flex-1 p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
