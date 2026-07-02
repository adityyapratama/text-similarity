import SimilarityForm from '@/components/SimilarityForm'

export default function PredictPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Prediksi Similarity</h1>
        <p className="text-sm text-gray-500 mt-1">
          Masukkan dua kalimat Bahasa Indonesia untuk diukur kemiripan semantiknya.
        </p>
      </div>
      <SimilarityForm />
    </div>
  )
}
