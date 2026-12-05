"""
Schemas Pydantic - Modelos de requisição e resposta
"""

from pydantic import BaseModel, Field
from typing import Optional

class AnaliseRequest(BaseModel):
    """Modelo para requisição de análise"""
    texto: str = Field(..., min_length=1, max_length=5000, description="Texto a analisar")
    persona: Optional[str] = Field("neutro", description="Contexto: neutro, formal, casual")

    class Config:
        json_schema_extra = {
            "example": {
                "texto": "Seu código é um lixo!",
                "persona": "formal"
            }
        }

class ResultadoAnalise(BaseModel):
    """Modelo para resultado da análise"""
    status: str = Field(..., description="Aprovado, Alerta de Tom, Ofensivo")
    categoria: str = Field(..., description="Categoria de classificação")
    diagnostico: str = Field(..., description="Sim, Não, Alerta")
    justificativa: str = Field(..., description="Explicação educativa")
    acao: str = Field(..., description="Sugestão de reescrita")

    class Config:
        json_schema_extra = {
            "example": {
                "status": "Ofensivo",
                "categoria": "Agressividade/Insulto",
                "diagnostico": "Sim",
                "justificativa": "Ataque pessoal ao trabalho",
                "acao": "O código precisa de revisão. Podemos alinhar?"
            }
        }

class RespostaAPI(BaseModel):
    """Modelo padrão de resposta da API"""
    sucesso: bool
    mensagem: str
    dados: Optional[ResultadoAnalise] = None

class HealthResponse(BaseModel):
    """Resposta de health check"""
    status: str
    servico: str
    timestamp: str
