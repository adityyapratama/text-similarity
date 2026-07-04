from sentence_transformers import SentenceTransformer
from core.config import settings

_model: SentenceTransformer | None = None

def get_model() -> SentenceTransformer:
    return _model

def load_model():
    global _model
    print(f"Loading model: {settings.MODEL_NAME}")
    _model = SentenceTransformer(settings.MODEL_NAME)
    print("Model loaded.")
