'use client'

import { useEffect, useState } from 'react'
import { fetchEvaluation, EvaluationResponse } from '@/lib/api'
import ScatterChart from '@/components/ScatterChart'

export default function EvaluationPage() {
  const [data, setData] = useState<EvaluationResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvaluation('test')
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Evaluasi Model</h1>
        <p className="text-sm text-gray-500 mt-1">
          Performa model SBERT terhadap seluruh test set <code className="font-mono text-blue-600">stsb_mt_id</code>.
        </p>
      </div>

      {loading && <p className="text-sm text-gray-400">Memuat data evaluasi...</p>}

      {data && (
        <div className="space-y-6">
          {/* Metric cards */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Pearson', value: data.pearson.toFixed(2), sub: 'Korelasi linear', good: true },
              { label: 'Spearman', value: data.spearman.toFixed(2), sub: 'Korelasi ranking', good: true },
              { label: 'Sampel', value: data.n_samples.toLocaleString(), sub: 'Test set', good: false },
              { label: 'Split', value: 'test', sub: 'stsb_mt_id', good: false },
            ].map(({ label, value, sub, good }) => (
              <div key={label} className="rounded-xl bg-gray-50 p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-gray-400">{label}</div>
                <div className={`mt-1.5 text-2xl font-mono font-medium ${good ? 'text-green-600' : 'text-gray-800'}`}>
                  {value}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
              </div>
            ))}
          </div>

          {/* Scatter plot */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-gray-600 mb-4">Prediksi vs. Ground Truth</h2>
            <ScatterChart data={data.scatter_data} />
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="inline-block w-3 h-3 rounded-full bg-blue-400 opacity-60" /> Data points
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="inline-block w-4 h-0.5 bg-red-400" style={{ borderTop: '2px dashed' }} /> Prediksi ideal
              </div>
            </div>
          </div>

          {/* Penjelasan metrik */}
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                title: 'Pearson Correlation',
                desc: 'Mengukur kekuatan hubungan linear antara skor prediksi model dan skor ground truth dari anotasi manusia. Nilai mendekati 1.0 menunjukkan prediksi model sangat selaras secara linear.'
              },
              {
                title: 'Spearman Correlation',
                desc: 'Mengukur konsistensi urutan (ranking) antara skor prediksi dan ground truth. Lebih robust terhadap distribusi non-normal dan merupakan metrik standar pada leaderboard STS Benchmark.'
              },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="text-xs font-semibold text-gray-700 mb-1">{title}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
