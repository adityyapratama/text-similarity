'use client'

import { useEffect, useState } from 'react'
import { fetchDataset, DatasetRow } from '@/lib/api'

type Split = 'train' | 'validation' | 'test'
const SPLITS: Split[] = ['train', 'validation', 'test']
const SPLIT_TOTAL: Record<Split, number> = { train: 5749, validation: 1500, test: 1379 }

function DiffPill({ diff }: { diff: number }) {
  const cls =
    diff < 0.5 ? 'bg-green-100 text-green-700' :
    diff < 1.0 ? 'bg-yellow-100 text-yellow-700' :
                 'bg-red-100 text-red-700'
  return (
    <span className={`inline-block rounded px-1.5 py-0.5 text-xs font-mono font-medium ${cls}`}>
      {diff.toFixed(1)}
    </span>
  )
}

export default function DatasetTable() {
  const [split, setSplit] = useState<Split>('test')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<DatasetRow[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const limit = 20
  const totalPages = Math.ceil(total / limit)

  useEffect(() => {
    setLoading(true)
    fetchDataset(split, page, limit)
      .then(res => { setData(res.data); setTotal(res.total) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [split, page])

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center gap-3">
        <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-0.5">
          {SPLITS.map(s => (
            <button
              key={s}
              onClick={() => { setSplit(s); setPage(1) }}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                split === s
                  ? 'bg-white text-gray-800 border border-gray-200 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {s} <span className="text-gray-400">({SPLIT_TOTAL[s].toLocaleString()})</span>
            </button>
          ))}
        </div>
        <span className="ml-auto text-xs text-gray-400">
          {((page - 1) * limit + 1).toLocaleString()}–{Math.min(page * limit, total).toLocaleString()} dari {total.toLocaleString()} baris
        </span>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="w-full text-sm table-fixed">
          <colgroup>
            <col className="w-10" />
            <col className="w-[30%]" />
            <col className="w-[30%]" />
            <col className="w-14" />
            <col className="w-14" />
            <col className="w-16" />
          </colgroup>
          <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-400">
            <tr>
              <th className="px-3 py-2 text-left">No.</th>
              <th className="px-3 py-2 text-left">Kalimat 1</th>
              <th className="px-3 py-2 text-left">Kalimat 2</th>
              <th className="px-3 py-2 text-right">GT</th>
              <th className="px-3 py-2 text-right">Pred</th>
              <th className="px-3 py-2 text-center">Selisih</th>
            </tr>
          </thead>
          <tbody className={loading ? 'opacity-40' : ''}>
            {data.map((row, i) => (
              <tr key={i} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-3 py-2 text-gray-400">{(page - 1) * limit + i + 1}</td>
                <td className="px-3 py-2 text-gray-700 truncate max-w-0" title={row.sentence1}>{row.sentence1}</td>
                <td className="px-3 py-2 text-gray-700 truncate max-w-0" title={row.sentence2}>{row.sentence2}</td>
                <td className="px-3 py-2 text-right font-mono text-gray-600">{row.ground_truth.toFixed(1)}</td>
                <td className="px-3 py-2 text-right font-mono text-blue-600">{row.predicted.toFixed(1)}</td>
                <td className="px-3 py-2 text-center"><DiffPill diff={row.diff} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">Halaman {page} dari {totalPages.toLocaleString()}</span>
        <div className="flex gap-1.5">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded border border-gray-200 px-2.5 py-1 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-40"
          >← Sebelumnya</button>
          {[...Array(Math.min(3, totalPages))].map((_, i) => {
            const n = page <= 2 ? i + 1 : page - 1 + i
            if (n > totalPages) return null
            return (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={`rounded border px-2.5 py-1 text-xs ${
                  n === page
                    ? 'border-blue-300 bg-blue-50 text-blue-600'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >{n}</button>
            )
          })}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded border border-gray-200 px-2.5 py-1 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-40"
          >Selanjutnya →</button>
        </div>
      </div>
    </div>
  )
}
