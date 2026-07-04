import os
import pickle
import numpy as np
import pandas as pd
from scipy.stats import pearsonr, spearmanr
from core.config import settings
from core.model import get_model
from services.similarity import cosine_similarity, cosine_to_score

# In-memory store: split -> DataFrame dengan kolom predicted & diff
_cache: dict[str, pd.DataFrame] = {}

def _csv_path(split: str) -> str:
    name_map = {
        "validation": "stsb_id_validation.csv",
        "test": "stsb_id_test.csv",
    }
    if split not in name_map:
        raise ValueError(f"Split '{split}' tidak dikenal. Gunakan: validation, test")
    return os.path.join(settings.DATA_DIR, name_map[split])

def _compute_predictions(df: pd.DataFrame) -> pd.DataFrame:
    model = get_model()
    sentences1 = df["sentence1"].tolist()
    sentences2 = df["sentence2"].tolist()

    print(f"  Encoding {len(df)} sentence pairs ...")
    emb1 = model.encode(sentences1, normalize_embeddings=True, batch_size=64, show_progress_bar=True)
    emb2 = model.encode(sentences2, normalize_embeddings=True, batch_size=64, show_progress_bar=True)

    cosines = [cosine_similarity(emb1[i], emb2[i]) for i in range(len(df))]
    predicted = [cosine_to_score(c) for c in cosines]

    df = df.copy()
    df["predicted"] = predicted
    df["diff"] = (df["predicted"] - df["score"]).abs().round(4)
    df["ground_truth"] = df["score"]
    return df

def precompute_all():
    cache_path = settings.CACHE_PATH

    if os.path.exists(cache_path):
        print(f"Loading embeddings cache from {cache_path} ...")
        with open(cache_path, "rb") as f:
            global _cache
            _cache = pickle.load(f)
        print("Cache loaded.")
        return

    print("Precomputing predictions for all splits ...")
    for split in ["validation", "test"]:
        print(f"Processing split: {split}")
        df = pd.read_csv(_csv_path(split))
        df = _compute_predictions(df)
        _cache[split] = df

    os.makedirs(os.path.dirname(cache_path), exist_ok=True)
    with open(cache_path, "wb") as f:
        pickle.dump(_cache, f)
    print(f"Cache saved to {cache_path}")

def get_dataset(split: str, page: int, limit: int) -> dict:
    if split not in _cache:
        raise ValueError(f"Split '{split}' tidak tersedia.")
    df = _cache[split]
    total = len(df)
    start = (page - 1) * limit
    end = start + limit
    rows = df.iloc[start:end]

    data = []
    for _, row in rows.iterrows():
        data.append({
            "sentence1": row["sentence1"],
            "sentence2": row["sentence2"],
            "ground_truth": round(float(row["ground_truth"]), 4),
            "predicted": round(float(row["predicted"]), 4),
            "diff": round(float(row["diff"]), 4),
        })
    return {"data": data, "total": total, "page": page, "limit": limit}

def get_evaluation(split: str) -> dict:
    if split not in _cache:
        raise ValueError(f"Split '{split}' tidak tersedia.")
    df = _cache[split]
    gt = df["ground_truth"].tolist()
    pred = df["predicted"].tolist()

    pearson_r, _ = pearsonr(gt, pred)
    spearman_r, _ = spearmanr(gt, pred)

    scatter_data = [
        {"ground_truth": round(float(g), 4), "predicted": round(float(p), 4)}
        for g, p in zip(gt, pred)
    ]

    return {
        "pearson": round(float(pearson_r), 4),
        "spearman": round(float(spearman_r), 4),
        "n_samples": len(df),
        "scatter_data": scatter_data,
    }
