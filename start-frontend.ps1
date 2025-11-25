# Script para iniciar el frontend de GLOWEX
Write-Host '🚀 Iniciando Frontend GLOWEX...' -ForegroundColor Green
Write-Host ''

# Cambiar al directorio del frontend
Set-Location frontend

# Ejecutar el servidor de desarrollo
Write-Host '✅ Ejecutando servidor frontend...' -ForegroundColor Green
Write-Host ''
npm run dev

