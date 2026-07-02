'use client'

import { useState } from 'react'
import { predict, PredictResponse } from '@/lib/api'

export default function SimilarityForm() {
  const [s1, setS1] = useState('')
  const [s2, setS2] = useState('')
  const [result, setResult] = useState<PredictResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    if (!s1.trim() || !s2.trim()) {
      setError('Kedua kalimat tidak boleh kosong.')
      return
    }
    setError(null)
    setLoading(true)
    try {
      const res = await predict(s1, s2)
      setResult(res)
    } catch {
      setError('Gagal menghubungi server.')
    } finally {
      setLoading(false)
    }
  }

  const filled = result ? Math.round((result.similarity_score / 5) * 10) : 0

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="grid grid-cols-2 gap-5">
        {[
          { label: 'Kalimat 1', val: s1, set: setS1, ph: 'Ketik kalimat pertama...' },
          { label: 'Kalimat 2', val: s2, set: setS2, ph: 'Ketik kalimat kedua...' },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-[11px] font-medium uppercase tracking-widest text-neutral-400 mb-2">
              {label}
            </label>
            <textarea
              value={val}
              onChange={e => set(e.target.value)}
              placeholder={ph}
              rows={4}
              className="w-full resize-none rounded-lg border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-300 outline-none focus:border-neutral-400 transition-colors bg-white"
            />
          </div>
        ))}
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full rounded-lg bg-neutral-900 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-40 transition-colors"
      >
        {loading ? 'Menghitung...' : 'Hitung Similarity'}
      </button>

      {/* Result */}
      {result && (
        <div className="pt-2 border-t border-neutral-100">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="text-5xl font-mono font-semibold tracking-tight text-neutral-900">
              {result.similarity_score.toFixed(2)}
            </span>
            <div>
              <div className="text-sm font-medium text-neutral-700">{result.interpretation}</div>
              <div className="text-xs text-neutral-400 mt-0.5">
                cosine <span className="font-mono">{result.raw_cosine.toFixed(3)}</span>
              </div>
            </div>
          </div>

          {/* Segment bar */}
          <div className="flex gap-1 mb-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-1 flex-1 rounded-full transition-colors"
                style={{ background: i < filled ? '#171717' : '#e5e5e5' }}
              />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
