from fastapi import APIRouter, HTTPException, Query
from schemas.models import DatasetResponse
from services.data_loader import get_dataset

router = APIRouter()

@router.get("/dataset", response_model=DatasetResponse)
def dataset(
    split: str = Query("test", description="train | validation | test"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=50),
):
    try:
        return get_dataset(split, page, limit)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
