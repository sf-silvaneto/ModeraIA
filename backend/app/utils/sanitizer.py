"""
Utilitários para sanitização de input
"""
import re
from typing import Optional

class InputSanitizer:
    """Sanitiza inputs do usuário para prevenir ataques e conteúdo malicioso"""
    
    # Padrões para detectar conteúdo potencialmente perigoso
    SQL_INJECTION_PATTERN = re.compile(
        r'(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|EXEC|ALTER|CREATE)\b.*\b(FROM|INTO|WHERE|SET)\b)',
        re.IGNORECASE
    )
    
    XSS_PATTERN = re.compile(
        r'<(script|iframe|object|embed|form|input|button|link|meta|style)[^>]*>',
        re.IGNORECASE
    )
    
    COMMAND_INJECTION_PATTERN = re.compile(
        r'[;&|`$(){}[\]<>]',  # Caracteres usados em command injection
    )
    
    @staticmethod
    def sanitize_text(text: str) -> str:
        """Sanitiza texto removendo caracteres perigosos"""
        if not text:
            return ""
        
        # Remove caracteres de controle exceto newline e tab
        sanitized = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]', '', text)
        
        # Remove múltiplos espaços consecutivos
        sanitized = re.sub(r' {2,}', ' ', sanitized)
        
        # Remove múltiplas newlines consecutivas
        sanitized = re.sub(r'\n{3,}', '\n\n', sanitized)
        
        return sanitized.strip()
    
    @staticmethod
    def detect_sql_injection(text: str) -> bool:
        """Detecta tentativas de SQL injection"""
        return bool(InputSanitizer.SQL_INJECTION_PATTERN.search(text))
    
    @staticmethod
    def detect_xss(text: str) -> bool:
        """Detecta tentativas de XSS"""
        return bool(InputSanitizer.XSS_PATTERN.search(text))
    
    @staticmethod
    def detect_command_injection(text: str) -> bool:
        """Detecta tentativas de command injection"""
        return bool(InputSanitizer.COMMAND_INJECTION_PATTERN.search(text))
    
    @staticmethod
    def validate_input(text: str, max_length: int = 5000) -> tuple[bool, Optional[str]]:
        """
        Valida input do usuário
        Retorna (valido, mensagem_erro)
        """
        if not text or not text.strip():
            return False, "Texto vazio"
        
        if len(text) > max_length:
            return False, f"Texto muito longo (máximo {max_length} caracteres)"
        
        if InputSanitizer.detect_sql_injection(text):
            return False, "Conteúdo potencialmente perigoso detectado (SQL injection)"
        
        if InputSanitizer.detect_xss(text):
            return False, "Conteúdo potencialmente perigoso detectado (XSS)"
        
        if InputSanitizer.detect_command_injection(text):
            return False, "Conteúdo potencialmente perigoso detectado (command injection)"
        
        return True, None

sanitizer = InputSanitizer()
