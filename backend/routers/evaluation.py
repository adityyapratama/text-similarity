from fastapi import APIRouter, HTTPException, Query
from schemas.models import EvaluationResponse
from services.data_loader import get_evaluation

router = APIRouter()

@router.get("/evaluation", response_model=EvaluationResponse)
def evaluation(split: str = Query("test")):
    try:
        return get_evaluation(split)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
