'use client'

import { useState } from 'react'
import { predict, PredictResponse } from '@/lib/api'

const INTERPRETATIONS: Record<string, { label: string; color: string }> = {
  'Tidak mirip':    { label: 'Tidak mirip',    color: 'bg-red-100 text-red-700' },
  'Sedikit mirip':  { label: 'Sedikit mirip',  color: 'bg-orange-100 text-orange-700' },
  'Cukup mirip':    { label: 'Cukup mirip',    color: 'bg-yellow-100 text-yellow-700' },
  'Mirip':          { label: 'Mirip',          color: 'bg-blue-100 text-blue-700' },
  'Sangat mirip':   { label: 'Sangat mirip',   color: 'bg-green-100 text-green-700' },
}

export default function SimilarityForm() {
  const [s1, setS1] = useState('')
  const [s2, setS2] = useState('')
  const [result, setResult] = useState<PredictResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    if (!s1.trim() || !s2.trim()) {
      setError('Kalimat 1 dan Kalimat 2 tidak boleh kosong.')
      return
    }
    setError(null)
    setLoading(true)
    try {
      const res = await predict(s1, s2)
      setResult(res)
    } catch (e) {
      setError('Gagal menghubungi server. Pastikan backend sudah berjalan.')
    } finally {
      setLoading(false)
    }
  }

  const scorePercent = result ? (result.similarity_score / 5) * 100 : 0
  const interp = result ? INTERPRETATIONS[result.interpretation] : null

  return (
    <div className="space-y-4">
      {/* Input area */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Kalimat 1', val: s1, set: setS1, ph: 'Ketik kalimat pertama...' },
          { label: 'Kalimat 2', val: s2, set: setS2, ph: 'Ketik kalimat kedua...' },
        ].map(({ label, val, set, ph }) => (
          <div key={label} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
              {label}
            </label>
            <textarea
              value={val}
              onChange={e => set(e.target.value)}
              placeholder={ph}
              rows={3}
              className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
      >
        {loading ? 'Menghitung...' : '✦ Hitung Similarity'}
      </button>

      {/* Result */}
      {result && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 flex items-center gap-6">
          {/* Score circle */}
          <div className="flex-shrink-0 w-20 h-20 rounded-full border-4 border-blue-100 flex flex-col items-center justify-center bg-blue-50">
            <span className="text-2xl font-mono font-semibold text-blue-700">
              {result.similarity_score.toFixed(1)}
            </span>
            <span className="text-xs text-blue-400">/ 5</span>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              {interp && (
                <span className={`text-xs font-semibold px-2 py-0.5 rounded ${interp.color}`}>
                  {interp.label}
                </span>
              )}
              <span className="text-xs text-gray-400">
                cosine: <span className="font-mono text-blue-500">{result.raw_cosine.toFixed(3)}</span>
              </span>
            </div>
            {/* Scale bar */}
            <div className="flex gap-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 flex-1 rounded-full"
                  style={{
                    background: i < Math.round(scorePercent / 10)
                      ? (result.similarity_score >= 3.5 ? '#10b981' : '#3b82f6')
                      : '#e5e7eb'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interpretasi legend */}
      <div className="grid grid-cols-5 gap-2 pt-2">
        {[
          ['0–1', 'Tidak mirip'],
          ['1–2', 'Sedikit mirip'],
          ['2–3', 'Cukup mirip'],
          ['3–4', 'Mirip'],
          ['4–5', 'Sangat mirip'],
        ].map(([range, name]) => (
          <div key={range} className="rounded-lg border border-gray-100 bg-gray-50 p-2 text-center">
            <div className="text-xs font-mono text-gray-400">{range}</div>
            <div className="text-xs text-gray-500 mt-0.5">{name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
