"""
Rotas de saúde - Health check
"""

from fastapi import APIRouter
from datetime import datetime

from app.api.schemas.models import HealthResponse

router = APIRouter()

@router.get("/", response_model=HealthResponse)
async def health_check():
    """
    Verifica se a API está funcionando
    """
    return HealthResponse(
        status="🟢 Online",
        servico="ModeraIA API",
        timestamp=datetime.now().isoformat()
    )
