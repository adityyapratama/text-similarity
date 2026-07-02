'use client'

import { useEffect, useState } from 'react'
import { fetchDataset, DatasetRow } from '@/lib/api'

type Split = 'validation' | 'test'
const SPLITS: Split[] = ['validation', 'test']
const SPLIT_TOTAL: Record<Split, number> = { validation: 1500, test: 1379 }

function DiffBadge({ diff }: { diff: number }) {
  const cls =
    diff < 0.5 ? 'text-emerald-600' :
    diff < 1.0 ? 'text-amber-600'   :
                 'text-red-500'
  return <span className={`font-mono text-xs ${cls}`}>{diff.toFixed(2)}</span>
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
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 rounded-lg border border-neutral-200 bg-neutral-50 p-0.5">
          {SPLITS.map(s => (
            <button
              key={s}
              onClick={() => { setSplit(s); setPage(1) }}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                split === s
                  ? 'bg-white text-neutral-900 shadow-sm border border-neutral-200'
                  : 'text-neutral-400 hover:text-neutral-600'
              }`}
            >
              {s}
              <span className="ml-1 text-neutral-300 font-normal">
                {SPLIT_TOTAL[s].toLocaleString()}
              </span>
            </button>
          ))}
        </div>
        <span className="text-xs text-neutral-400">
          {((page - 1) * limit + 1)}–{Math.min(page * limit, total)} / {total.toLocaleString()}
        </span>
      </div>

      {/* Table */}
      <div className={`transition-opacity ${loading ? 'opacity-40' : 'opacity-100'}`}>
        <table className="w-full text-sm table-fixed">
          <colgroup>
            <col className="w-9" />
            <col className="w-[32%]" />
            <col className="w-[32%]" />
            <col className="w-12" />
            <col className="w-12" />
            <col className="w-14" />
          </colgroup>
          <thead>
            <tr className="border-b border-neutral-100">
              <th className="pb-2 text-left text-[10px] font-semibold uppercase tracking-widest text-neutral-400">#</th>
              <th className="pb-2 text-left text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Kalimat 1</th>
              <th className="pb-2 text-left text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Kalimat 2</th>
              <th className="pb-2 text-right text-[10px] font-semibold uppercase tracking-widest text-neutral-400">GT</th>
              <th className="pb-2 text-right text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Pred</th>
              <th className="pb-2 text-center text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Δ</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors group">
                <td className="py-2.5 text-xs text-neutral-300">{(page - 1) * limit + i + 1}</td>
                <td className="py-2.5 pr-3 text-neutral-600 truncate max-w-0 text-xs" title={row.sentence1}>{row.sentence1}</td>
                <td className="py-2.5 pr-3 text-neutral-600 truncate max-w-0 text-xs" title={row.sentence2}>{row.sentence2}</td>
                <td className="py-2.5 text-right font-mono text-xs text-neutral-400">{row.ground_truth.toFixed(1)}</td>
                <td className="py-2.5 text-right font-mono text-xs font-medium text-neutral-900">{row.predicted.toFixed(1)}</td>
                <td className="py-2.5 text-center"><DiffBadge diff={row.diff} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-neutral-400">Hal. {page} / {totalPages}</span>
        <div className="flex gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-md border border-neutral-200 px-2.5 py-1 text-xs text-neutral-500 hover:bg-neutral-50 disabled:opacity-30 transition-colors"
          >←</button>
          {[...Array(Math.min(3, totalPages))].map((_, i) => {
            const n = page <= 2 ? i + 1 : page - 1 + i
            if (n > totalPages) return null
            return (
              <button key={n} onClick={() => setPage(n)}
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                  n === page
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50'
                }`}
              >{n}</button>
            )
          })}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded-md border border-neutral-200 px-2.5 py-1 text-xs text-neutral-500 hover:bg-neutral-50 disabled:opacity-30 transition-colors"
          >→</button>
        </div>
      </div>
    </div>
  )
}
