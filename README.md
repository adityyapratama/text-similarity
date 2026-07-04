# Semantic Textual Similarity — Bahasa Indonesia

Aplikasi full-stack untuk mengukur kemiripan semantik dua kalimat Bahasa Indonesia menggunakan model SBERT.

## Stack
- **Backend**: FastAPI + Sentence-Transformers (`paraphrase-multilingual-MiniLM-L12-v2`)
- **Frontend**: Next.js 16 + Tailwind CSS + Recharts
- **Dataset**: `LazarusNLP/stsb_mt_id`

## Menjalankan

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000`

## Fitur
- Prediksi similarity dua kalimat secara real-time
- Browse dataset dengan perbandingan prediksi vs. ground truth
- Evaluasi model (Pearson & Spearman correlation + scatter plot)
