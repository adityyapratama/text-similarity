import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import NavLinks from '@/components/NavLinks'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'STS Indonesia',
  description: 'Semantic Textual Similarity untuk teks Bahasa Indonesia',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-white min-h-screen`}>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-52 shrink-0 border-r border-neutral-100 flex flex-col py-8 px-5">
            <div className="mb-8">
              <div className="text-sm font-semibold tracking-tight text-neutral-900">STS Indonesia</div>
              <div className="text-xs text-neutral-400 mt-0.5">Semantic Textual Similarity</div>
            </div>

            <div className="flex-1">
              <NavLinks />
            </div>

            <div className="text-[10px] text-neutral-300 leading-relaxed">
              paraphrase-multilingual<br />MiniLM-L12-v2
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0 p-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
