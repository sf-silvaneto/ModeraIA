from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    APP_NAME: str = "ModeraIA"
    DEBUG: bool = False
    HOST: str = "0.0.0.0"
    PORT: int = 8000

    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "ModeraIA API"

    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
    ]
    ALLOWED_HOSTS: List[str] = ["localhost", "127.0.0.1", "0.0.0.0"]

    GROQ_API_KEY: str = ""
    GROQ_MODEL: str = "llama-3.3-70b-versatile"

    # PRIVACIDADE: Nenhum banco de dados - tudo é processado em memória e descartado
    # Não salvamos nenhum dado do usuário

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
