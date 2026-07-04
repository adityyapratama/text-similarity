import { PredictResponse } from "@/lib/api";

export default function ScoreDisplay({ result }: { result: PredictResponse }) {
  const pct = (result.similarity_score / 5) * 100;

  return (
    <div className="mt-6 p-5 rounded-lg border border-stone-200 bg-white">
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl font-semibold text-stone-900">{result.similarity_score.toFixed(2)}</span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-md border border-stone-200 bg-stone-100 text-stone-700">
          {result.interpretation}
        </span>
      </div>

      <div className="w-full bg-stone-100 rounded-full h-1.5 mb-4">
        <div
          className="h-1.5 rounded-full bg-slate-700 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="text-xs text-stone-400">
        Skor: <span className="text-stone-600 font-medium">{result.similarity_score.toFixed(4)}</span> / 5
        &nbsp;&middot;&nbsp;
        Cosine: <span className="text-stone-600 font-medium">{result.raw_cosine.toFixed(4)}</span>
      </p>
    </div>
  );
}
