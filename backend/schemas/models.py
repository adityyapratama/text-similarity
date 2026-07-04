from pydantic import BaseModel

class PredictRequest(BaseModel):
    sentence1: str
    sentence2: str

class PredictResponse(BaseModel):
    similarity_score: float
    raw_cosine: float
    interpretation: str

class DatasetRow(BaseModel):
    sentence1: str
    sentence2: str
    ground_truth: float
    predicted: float
    diff: float

class DatasetResponse(BaseModel):
    data: list[DatasetRow]
    total: int
    page: int
    limit: int

class EvaluationResponse(BaseModel):
    pearson: float
    spearman: float
    n_samples: int
    scatter_data: list[dict]
