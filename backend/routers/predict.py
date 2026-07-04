from fastapi import APIRouter, HTTPException
from schemas.models import PredictRequest, PredictResponse
from services.similarity import predict_similarity

router = APIRouter()

@router.post("/predict", response_model=PredictResponse)
def predict(body: PredictRequest):
    if not body.sentence1.strip() or not body.sentence2.strip():
        raise HTTPException(status_code=422, detail="sentence1 dan sentence2 tidak boleh kosong.")
    result = predict_similarity(body.sentence1.strip(), body.sentence2.strip())
    return result
