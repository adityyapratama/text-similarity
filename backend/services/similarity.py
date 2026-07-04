import numpy as np
from core.model import get_model

def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

def cosine_to_score(cosine: float) -> float:
    # Scale cosine [-1, 1] ke rentang STS [0, 5]
    return round((cosine + 1) / 2 * 5, 4)

def get_interpretation(score: float) -> str:
    if score < 1:
        return "Tidak mirip"
    elif score < 2:
        return "Sedikit mirip"
    elif score < 3:
        return "Cukup mirip"
    elif score < 4:
        return "Mirip"
    else:
        return "Sangat mirip"

def predict_similarity(sentence1: str, sentence2: str) -> dict:
    model = get_model()
    embeddings = model.encode([sentence1, sentence2], normalize_embeddings=True)
    cosine = cosine_similarity(embeddings[0], embeddings[1])
    score = cosine_to_score(cosine)
    return {
        "similarity_score": score,
        "raw_cosine": round(cosine, 4),
        "interpretation": get_interpretation(score),
    }
