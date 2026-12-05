import json
import logging
import hashlib
from typing import Dict
from groq import Groq

from app.config import settings
from app.utils.constants import SYSTEM_PROMPT, PROMPT_PERSONA

logger = logging.getLogger(__name__)

class GroqService:
    def __init__(self):
        self.client = Groq(api_key=settings.GROQ_API_KEY)
        self.model_name = settings.GROQ_MODEL
        self.cache = {}  # Cache em memória para resultados
        logger.info(f"✅ Groq inicializado: {settings.GROQ_MODEL}")

    def _get_cache_key(self, texto: str, persona: str) -> str:
        """Gera chave única para cache baseada no texto e persona"""
        content = f"{texto}:{persona}".encode('utf-8')
        return hashlib.md5(content).hexdigest()

    def analisar(self, texto: str, persona: str = "neutro") -> Dict:
        try:
            # Verificar cache
            cache_key = self._get_cache_key(texto, persona)
            if cache_key in self.cache:
                logger.info(f"✅ Cache hit para mensagem: {texto[:50]}...")
                return self.cache[cache_key]

            prompt_persona = PROMPT_PERSONA.get(persona, "")
            mensagem = f"{SYSTEM_PROMPT}\n\n{prompt_persona}\n\nMensagem: {texto}"

            resposta = self.client.chat.completions.create(
                model=self.model_name,
                messages=[
                    {"role": "system", "content": "Você é um assistente de moderação de comunicação. Responda sempre em formato JSON válido com os campos: status, categoria, diagnostico, justificativa, acao."},
                    {"role": "user", "content": mensagem}
                ],
                temperature=0.7,
                response_format={"type": "json_object"}
            )

            resultado = json.loads(resposta.choices[0].message.content)

            # Salvar no cache
            self.cache[cache_key] = resultado
            logger.info(f"✅ Análise realizada e cacheada: {texto[:50]}...")

            return resultado

        except Exception as e:
            logger.error(f"❌ Erro na API do Groq: {str(e)}")
            raise

groq_service = GroqService()
