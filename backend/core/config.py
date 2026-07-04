from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MODEL_NAME: str = "paraphrase-multilingual-MiniLM-L12-v2"
    DATA_DIR: str = "data"
    CACHE_PATH: str = "data/embeddings_cache.pkl"

    class Config:
        env_file = ".env"

settings = Settings()
