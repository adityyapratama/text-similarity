import DatasetTable from '@/components/DatasetTable'

export default function DatasetPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Browse Dataset</h1>
        <p className="text-sm text-gray-500 mt-1">
          Telusuri pasangan kalimat <code className="font-mono text-blue-600">stsb_mt_id</code> beserta perbandingan skor prediksi vs. ground truth.
        </p>
      </div>
      <DatasetTable />
    </div>
  )
}
