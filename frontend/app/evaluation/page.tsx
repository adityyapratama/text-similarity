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
    <div className="max-w-3xl">
      <div className="mb-10">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Evaluasi Model</h1>
        <p className="text-sm text-neutral-400 mt-1.5">
          Performa model terhadap test set{' '}
          <code className="font-mono text-neutral-600">stsb_mt_id</code> — {data?.n_samples.toLocaleString() ?? '...'} sampel.
        </p>
      </div>

      {loading && <p className="text-sm text-neutral-400">Memuat...</p>}

      {data && (
        <div className="space-y-10">
          {/* Metrics */}
          <div className="grid grid-cols-2 gap-px bg-neutral-100 border border-neutral-100 rounded-xl overflow-hidden">
            {[
              { label: 'Pearson',  value: data.pearson.toFixed(4),  sub: 'Korelasi linear'  },
              { label: 'Spearman', value: data.spearman.toFixed(4), sub: 'Korelasi ranking' },
            ].map(({ label, value, sub }) => (
              <div key={label} className="bg-white px-8 py-7">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-3">{label}</div>
                <div className="text-4xl font-mono font-medium tracking-tight text-neutral-900">{value}</div>
                <div className="text-xs text-neutral-400 mt-2">{sub}</div>
              </div>
            ))}
          </div>

          {/* Scatter */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium text-neutral-700">Prediksi vs. Ground Truth</h2>
              <div className="flex gap-4 text-xs text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-neutral-900 opacity-35 inline-block" />
                  Data points
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-4 border-t border-dashed border-neutral-300" />
                  Ideal
                </span>
              </div>
            </div>
            <ScatterChart data={data.scatter_data} />
          </div>

          {/* Info */}
          <div className="border-t border-neutral-100 pt-8 grid grid-cols-2 gap-8">
            {[
              {
                title: 'Pearson Correlation',
                desc: 'Mengukur hubungan linear antara skor prediksi dan ground truth. Nilai mendekati 1.0 berarti prediksi model sangat selaras dengan anotasi manusia.'
              },
              {
                title: 'Spearman Correlation',
                desc: 'Mengukur konsistensi ranking antara prediksi dan ground truth. Lebih robust terhadap distribusi non-normal — metrik standar STS Benchmark.'
              },
            ].map(({ title, desc }) => (
              <div key={title}>
                <div className="text-xs font-semibold text-neutral-700 mb-1.5">{title}</div>
                <p className="text-xs text-neutral-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
