from fastapi import APIRouter, HTTPException, status, Request
from typing import List
import logging

from app.api.schemas.models import AnaliseRequest, RespostaAPI, ResultadoAnalise
from app.services.groq_service import groq_service
from app.utils.constants import MENSAGENS
from app.utils.sanitizer import sanitizer
from app.utils.spam_detector import spam_detector

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/", response_model=RespostaAPI)
async def analisar_mensagem(request: AnaliseRequest, http_request: Request):
    try:
        if not request.texto or len(request.texto.strip()) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=MENSAGENS["entrada_vazia"]
            )

        if len(request.texto) > 5000:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=MENSAGENS["entrada_muito_longa"]
            )

        # Detecção de spam
        client_ip = http_request.client.host if http_request.client else "unknown"
        is_spam, spam_reason = spam_detector.is_spam(request.texto, client_ip)
        if is_spam:
            logger.warning(f"Spam detectado de {client_ip}: {spam_reason}")
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Limite de requisições excedido: {spam_reason}"
            )

        # Sanitização e validação de input
        texto_sanitizado = sanitizer.sanitize_text(request.texto)
        valido, erro = sanitizer.validate_input(texto_sanitizado)
        if not valido:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=erro
            )

        resultado_json = groq_service.analisar(texto_sanitizado, request.persona)
        resultado = ResultadoAnalise(**resultado_json)

        return RespostaAPI(
            sucesso=True,
            mensagem=MENSAGENS["sucesso"],
            dados=resultado
        )

    except HTTPException:
        raise
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
    except Exception as e:
        logger.error(f"Erro inesperado: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=MENSAGENS["erro_gemini"]
        )

@router.post("/lote", response_model=dict)
async def analisar_lote(mensagens: List[AnaliseRequest]):
    if len(mensagens) > 50:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Máximo 50 mensagens por lote"
        )

    resultados = []
    for msg in mensagens:
        try:
            # Validar tamanho de cada mensagem
            if len(msg.texto) > 5000:
                resultados.append({"sucesso": False, "erro": "Mensagem excede 5.000 caracteres"})
                continue

            resultado_json = groq_service.analisar(msg.texto, msg.persona)
            resultado = ResultadoAnalise(**resultado_json)
            resultados.append({"sucesso": True, "dados": resultado})
        except Exception as e:
            resultados.append({"sucesso": False, "erro": str(e)})

    return {
        "total": len(mensagens),
        "analisadas": len([r for r in resultados if r["sucesso"]]),
        "resultados": resultados
    }

