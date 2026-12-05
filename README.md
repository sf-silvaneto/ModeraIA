<div align="center">

# 🛡️ ModeraIA

### Assistente de comunicação respeitosa com Inteligência Artificial

Analisa o tom de uma mensagem **antes de ela ser enviada**, explica o problema de forma educativa e sugere uma reescrita mais empática.

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Groq](https://img.shields.io/badge/LLM-Groq_%7C_Llama_3.3-F55036)
![License](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

</div>

---

## 💡 O problema

Em chats de empresas, grupos e redes sociais, muitas mensagens soam agressivas, irônicas ou preconceituosas sem que o autor perceba. Ferramentas de moderação tradicionais apenas **bloqueiam** o conteúdo, sem ensinar nada.

## ✅ A proposta

O **ModeraIA** não censura: ele **orienta**. Cada mensagem passa por três etapas:

| Pilar | O que faz |
|---|---|
| 🔍 **Diagnóstico** | Classifica a mensagem: ofensiva, alerta ou adequada |
| 📚 **Justificativa** | Explica *por que* o tom pode ferir, de forma educativa e não punitiva |
| ✍️ **Ação** | Sugere uma reescrita construtiva no tom escolhido |

**Exemplo**

> **Entrada:** "De novo esse relatório errado? Parece que ninguém aqui sabe ler."
>
> **Diagnóstico:** Alerta · *Agressividade / Tom passivo-agressivo*
> **Justificativa:** A generalização e a ironia atacam as pessoas em vez de apontar o problema.
> **Sugestão (formal):** "Notei algumas inconsistências no relatório. Podemos revisar juntos os pontos de atenção?"

*(exemplo ilustrativo do formato de resposta)*

### Categorias analisadas

- **Agressividade / Insulto**: xingamentos e ataques pessoais
- **Discurso de ódio / Preconceito**: racismo, machismo, homofobia, xenofobia
- **Tom passivo-agressivo**: ironia, sarcasmo e manipulação indireta
- **Linguagem inadequada (NSFW)**
- **Nenhuma**: mensagem respeitosa

---

## ✨ Funcionalidades

- **Análise individual**, com 3 personas de reescrita: *Neutro*, *Formal* e *Casual*
- **Análise em lote**: upload de até 5 arquivos `.txt`, com até 50 mensagens por lote e estatísticas do resultado
- **Interface responsiva** (mobile-first) com **modo claro/escuro**
- **Health check** da API em tempo real

### 🔐 Segurança e boas práticas

- **Sanitização de entrada** contra padrões de SQL injection, XSS e command injection
- **Detecção de spam e rate limiting** (limite por minuto e de mensagens idênticas)
- **Cache em memória** (hash MD5 de texto + persona) para evitar chamadas repetidas à IA
- **Privacidade por design**: sem banco de dados, as mensagens são processadas em memória e descartadas
- **CORS e Trusted Hosts** configurados no FastAPI
- Chaves de API apenas em variáveis de ambiente (`.env`, fora do versionamento)

---

## 🏗️ Arquitetura

```mermaid
flowchart LR
    U[Usuário] --> F[Frontend<br/>React + Vite + Tailwind]
    F -- HTTP/JSON --> B[Backend<br/>FastAPI]
    B --> S[Sanitização<br/>+ Anti-spam]
    S --> C{Cache?}
    C -- sim --> B
    C -- não --> G[Groq API<br/>Llama 3.3 70B]
    G -- JSON estruturado --> B
```

```
ModeraIA/
├── backend/                  # API em FastAPI (Python)
│   ├── app/
│   │   ├── api/routes/       # Endpoints: análise e health check
│   │   ├── api/schemas/      # Modelos Pydantic (validação)
│   │   ├── services/         # Integração com a Groq API (LLM)
│   │   ├── utils/            # Prompts, sanitizador, detector de spam
│   │   ├── config.py         # Configurações via variáveis de ambiente
│   │   └── main.py           # Aplicação FastAPI
│   ├── requirements.txt
│   └── .env.example
├── frontend/                 # Interface em React
│   └── src/
│       ├── components/       # Formulário, análise em lote, páginas
│       ├── context/          # Tema claro/escuro
│       └── services/api.js   # Cliente Axios
└── INICIAR.bat               # Inicialização automática (Windows)
```

---

## 🚀 Como executar

**Pré-requisitos:** Python 3.11+, Node.js 18+ e uma chave gratuita da [Groq](https://console.groq.com/keys).

### Opção 1: Windows (automático)

Dê um duplo clique em `INICIAR.bat`. O script verifica as dependências, cria o `.env`, sobe backend e frontend e abre o navegador.

### Opção 2: Manual

```bash
# 1. Backend
cd backend
cp .env.example .env          # coloque sua GROQ_API_KEY no .env
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# 2. Frontend (em outro terminal)
cd frontend
npm install
npm run dev
```

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:3000 |
| API | http://localhost:8000 |
| Documentação Swagger | http://localhost:8000/docs |

### Variáveis de ambiente (`backend/.env`)

```env
GROQ_API_KEY=sua_chave_groq_aqui
GROQ_MODEL=llama-3.3-70b-versatile
```

> ⚠️ Nunca faça commit do arquivo `.env`. Ele já está no `.gitignore`.

---

## 🔌 API

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/v1/health/` | Status da API |
| `POST` | `/api/v1/analise/` | Analisa uma mensagem |
| `POST` | `/api/v1/analise/lote` | Analisa até 50 mensagens |

**Requisição**

```json
POST /api/v1/analise/
{ "texto": "Sua mensagem aqui", "persona": "formal" }
```

**Resposta**

```json
{
  "sucesso": true,
  "mensagem": "Análise concluída com sucesso",
  "dados": {
    "status": "Aprovado",
    "categoria": "Nenhuma",
    "diagnostico": "Não",
    "justificativa": "A mensagem é respeitosa e adequada.",
    "acao": ""
  }
}
```

No endpoint de lote, o corpo é uma lista: `[{ "texto": "...", "persona": "neutro" }, ...]`.

---

## 🧠 O que aprendi

- Integrar um **LLM** a uma API real, com **saída em JSON estruturado** e *prompt engineering* por persona
- Separar **frontend e backend** e documentar a API automaticamente com OpenAPI/Swagger
- Aplicar **segurança na entrada** (sanitização, rate limiting) e **privacidade por design**
- Gerenciar **segredos** com variáveis de ambiente

## 🗺️ Próximos passos

- [ ] Histórico de análises e exportação (PDF/CSV)
- [ ] Testes automatizados (pytest)
- [ ] Deploy público (frontend + API)
- [ ] Integração com Discord e Slack
- [ ] Suporte a outros idiomas

---

## 👤 Autor

**Silvestre Fernandes**, estudante de Ciência da Computação (UnP) com foco em automação, IA e segurança.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-silvestrefernandes-0A66C2?logo=linkedin)](https://www.linkedin.com/in/silvestrefernandes/)
[![GitHub](https://img.shields.io/badge/GitHub-sf--silvaneto-181717?logo=github)](https://github.com/sf-silvaneto)

Projeto acadêmico desenvolvido com apoio de ferramentas de IA generativa. Licença [MIT](./LICENSE).
