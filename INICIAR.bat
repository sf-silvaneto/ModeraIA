@echo off
title ModeraIA - Inicializador Automático

echo.
echo Iniciando ModeraIA...
echo.

REM Verificar se as pastas existem
if not exist "backend" (
    echo [ERRO] Pasta 'backend' nao encontrada!
    pause
    exit /b 1
)

if not exist "frontend" (
    echo [ERRO] Pasta 'frontend' nao encontrada!
    pause
    exit /b 1
)

REM Verificar se Python esta instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Python nao esta instalado!
    echo Por favor, instale Python em https://python.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('python --version') do set PYTHON_VERSION=%%i
echo [OK] Python encontrado: %PYTHON_VERSION%

REM Verificar se Node.js esta instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Node.js nao esta instalado!
    echo Por favor, instale Node.js em https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js encontrado: %NODE_VERSION%

REM Criar arquivo .env no backend se nao existir
if not exist "backend\.env" (
    echo [AVISO] Arquivo .env nao encontrado no backend
    echo Criando arquivo .env padrao...
    (
        echo GROQ_API_KEY=your_groq_api_key_here
        echo GROQ_MODEL=llama-3.3-70b-versatile
    ) > backend\.env
    echo [AVISO] Por favor, configure sua GROQ_API_KEY no arquivo backend\.env
    echo Obtenha uma chave gratuita em https://console.groq.com/keys
    echo Pressione qualquer tecla para continuar ou Ctrl+C para cancelar...
    pause >nul
)

REM Instalar dependencias do backend
echo Verificando dependencias do backend...
cd backend
pip install -r requirements.txt -q
cd ..

REM Instalar dependencias do frontend
echo Verificando dependencias do frontend...
cd frontend
if not exist "node_modules" (
    npm install
)
cd ..

REM Abrir terminal do backend
echo Iniciando backend...
start "ModeraIA Backend" cmd /k "cd backend && python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

REM Aguardar 3 segundos para o backend iniciar
timeout /t 3 /nobreak >nul

REM Abrir terminal do frontend
echo Iniciando frontend...
start "ModeraIA Frontend" cmd /k "cd frontend && npm run dev"

REM Aguardar 2 segundos para o frontend iniciar
timeout /t 2 /nobreak >nul

REM Abrir navegador
echo Abrindo navegador...
start http://localhost:3000

echo.
echo [OK] ModeraIA iniciado com sucesso!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
echo Feche as janelas de terminal para encerrar os servicos
echo.
pause
