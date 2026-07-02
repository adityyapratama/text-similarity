import SimilarityForm from '@/components/SimilarityForm'

const EXAMPLES = [
  {
    s1: 'Seorang pria sedang bermain gitar.',
    s2: 'Seorang pria memainkan alat musik petik.',
    label: 'Sangat mirip',
    score: '≈ 4.2',
  },
  {
    s1: 'Anak-anak bermain di taman.',
    s2: 'Para siswa sedang belajar di kelas.',
    label: 'Tidak mirip',
    score: '≈ 0.8',
  },
  {
    s1: 'Harga bahan bakar naik bulan ini.',
    s2: 'Pemerintah menaikkan tarif BBM.',
    label: 'Mirip',
    score: '≈ 3.5',
  },
]

export default function PredictPage() {
  return (
    <div className="grid grid-cols-[1fr_280px] gap-12 items-start">
      {/* Left — Form */}
      <div>
        <div className="mb-8">
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Prediksi Similarity</h1>
          <p className="text-sm text-neutral-400 mt-1.5">
            Masukkan dua kalimat Bahasa Indonesia untuk diukur kemiripan semantiknya.
          </p>
        </div>
        <SimilarityForm />
      </div>

      {/* Right — Info panel */}
      <div className="space-y-5 pt-1">
        {/* Model info */}
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-3">Model</div>
          <div className="space-y-1.5 text-xs text-neutral-500 leading-relaxed">
            <p>
              Menggunakan <span className="font-mono text-neutral-700">paraphrase-multilingual-MiniLM-L12-v2</span> dari Sentence-BERT.
            </p>
            <p>
              Model ini mengubah kalimat menjadi vektor embedding, lalu menghitung cosine similarity di antara keduanya.
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-100" />

        {/* Example pairs */}
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-3">Contoh</div>
          <div className="space-y-4">
            {EXAMPLES.map((ex, i) => (
              <div key={i} className="space-y-1">
                <div className="text-xs text-neutral-600 leading-relaxed">
                  &ldquo;{ex.s1}&rdquo;
                </div>
                <div className="text-xs text-neutral-600 leading-relaxed">
                  &ldquo;{ex.s2}&rdquo;
                </div>
                <div className="flex items-center gap-2 pt-0.5">
                  <span className="text-[10px] font-mono text-neutral-400">{ex.score}</span>
                  <span className="text-[10px] text-neutral-400">·</span>
                  <span className="text-[10px] text-neutral-500">{ex.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-neutral-100" />

        {/* Scale */}
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-3">Skala</div>
          <div className="space-y-1.5">
            {[
              ['0 – 1', 'Tidak mirip'],
              ['1 – 2', 'Sedikit mirip'],
              ['2 – 3', 'Cukup mirip'],
              ['3 – 4', 'Mirip'],
              ['4 – 5', 'Sangat mirip'],
            ].map(([range, label]) => (
              <div key={range} className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-neutral-400">{range}</span>
                <span className="text-[10px] text-neutral-500">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
