from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.model import load_model
from services.data_loader import precompute_all
from routers import predict, dataset, evaluation

@asynccontextmanager
async def lifespan(app: FastAPI):
    load_model()
    precompute_all()
    yield
# this is the main entry point for the FastAPI application. It sets up the application, including middleware and routers, and defines a root endpoint that returns a status message. The lifespan function is used to load the model and precompute data when the application starts.
app = FastAPI(title="STS Bahasa Indonesia API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict.router, prefix="/api")
app.include_router(dataset.router, prefix="/api")
app.include_router(evaluation.router, prefix="/api")

@app.get("/")
def root():
    return {"status": "ok", "message": "STS API is running"}
