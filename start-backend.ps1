# Script para iniciar el backend de GLOWEX
Write-Host '🚀 Iniciando Backend GLOWEX...' -ForegroundColor Green
Write-Host ''

# Verificar que el entorno virtual existe
if (-Not (Test-Path '.\venv\Scripts\python.exe')) {
    Write-Host '❌ Error: Entorno virtual no encontrado. Ejecuta: python -m venv venv' -ForegroundColor Red
    exit 1
}

# Cambiar al directorio del backend
Set-Location ai-service

# Ejecutar el servidor usando el Python del entorno virtual
Write-Host '✅ Ejecutando servidor backend en http://localhost:8000' -ForegroundColor Green
Write-Host ''
& '..\venv\Scripts\python.exe' main.py

