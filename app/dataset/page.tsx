import DatasetTable from '@/components/DatasetTable'

export default function DatasetPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Browse Dataset</h1>
        <p className="text-sm text-neutral-400 mt-1.5">
          Pasangan kalimat <code className="font-mono text-neutral-600">stsb_mt_id</code> — prediksi model vs. ground truth.
        </p>
      </div>
      <DatasetTable />
    </div>
  )
}
