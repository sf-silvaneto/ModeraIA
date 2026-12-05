"""
Detector de spam e conteúdo repetido
"""
import hashlib
from typing import Dict, Set
from collections import defaultdict
import time

class SpamDetector:
    """Detecta spam e conteúdo repetido"""
    
    def __init__(self, max_requests_per_minute: int = 30, max_identical_per_hour: int = 5):
        self.max_requests_per_minute = max_requests_per_minute
        self.max_identical_per_hour = max_identical_per_hour
        
        # Armazena timestamps de requisições por hash do conteúdo
        self.content_hashes: Dict[str, list] = defaultdict(list)
        
        # Armazena timestamps de requisições por IP (simulado)
        self.request_timestamps: list = []
        
        # Cache de hashes recentes
        self.recent_hashes: Set[str] = set()
        
    def _get_content_hash(self, text: str) -> str:
        """Gera hash do conteúdo para detecção de duplicatas"""
        # Normaliza o texto antes de fazer o hash
        normalized = text.lower().strip()
        return hashlib.md5(normalized.encode()).hexdigest()
    
    def is_spam(self, text: str, ip: str = "default") -> tuple[bool, str]:
        """
        Verifica se o conteúdo é spam
        Retorna (is_spam, reason)
        """
        current_time = time.time()
        
        # Limpa timestamps antigos (mais de 1 hora)
        self._cleanup_old_entries(current_time)
        
        # Verifica rate limiting por minuto
        recent_requests = [t for t in self.request_timestamps if current_time - t < 60]
        if len(recent_requests) >= self.max_requests_per_minute:
            return True, f"Muitas requisições em curto período ({len(recent_requests)}/min)"
        
        # Verifica conteúdo idêntico repetido
        content_hash = self._get_content_hash(text)
        if content_hash in self.content_hashes:
            identical_count = len(self.content_hashes[content_hash])
            if identical_count >= self.max_identical_per_hour:
                return True, f"Conteúdo repetido muitas vezes ({identical_count}/hora)"
        
        # Registra a requisição
        self.request_timestamps.append(current_time)
        self.content_hashes[content_hash].append(current_time)
        self.recent_hashes.add(content_hash)
        
        return False, ""
    
    def _cleanup_old_entries(self, current_time: float):
        """Remove entradas antigas (mais de 1 hora)"""
        one_hour_ago = current_time - 3600
        
        # Limpa timestamps de requisições
        self.request_timestamps = [
            t for t in self.request_timestamps if t > one_hour_ago
        ]
        
        # Limpa hashes de conteúdo
        for content_hash in list(self.content_hashes.keys()):
            self.content_hashes[content_hash] = [
                t for t in self.content_hashes[content_hash] if t > one_hour_ago
            ]
            if not self.content_hashes[content_hash]:
                del self.content_hashes[content_hash]
                self.recent_hashes.discard(content_hash)

spam_detector = SpamDetector()
