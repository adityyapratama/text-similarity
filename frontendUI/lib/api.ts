const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

export interface PredictResponse {
  similarity_score: number
  raw_cosine: number
  interpretation: string
}

export interface DatasetRow {
  sentence1: string
  sentence2: string
  ground_truth: number
  predicted: number
  diff: number
}

export interface DatasetResponse {
  data: DatasetRow[]
  total: number
  page: number
  limit: number
}

export interface EvaluationResponse {
  pearson: number
  spearman: number
  n_samples: number
  scatter_data: { ground_truth: number; predicted: number }[]
}

export async function predict(sentence1: string, sentence2: string): Promise<PredictResponse> {
  const res = await fetch(`${BASE}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sentence1, sentence2 }),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function fetchDataset(
  split: 'train' | 'validation' | 'test' = 'test',
  page = 1,
  limit = 20
): Promise<DatasetResponse> {
  const res = await fetch(`${BASE}/api/dataset?split=${split}&page=${page}&limit=${limit}`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function fetchEvaluation(
  split: 'train' | 'validation' | 'test' = 'test'
): Promise<EvaluationResponse> {
  const res = await fetch(`${BASE}/api/evaluation?split=${split}`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
