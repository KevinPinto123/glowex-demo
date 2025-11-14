# GLOWEX - Instrucciones de Ejecución

## 🚀 Cómo ejecutar el proyecto

### Terminal 1 - Backend (Python)
```bash
# Activar entorno virtual
venv\Scripts\activate

# Ir a la carpeta del backend
cd ai-service

# Ejecutar el servidor
python main.py
```

El backend estará disponible en: http://localhost:8000

### Terminal 2 - Frontend (React + Vite)
```bash
# Ir a la carpeta del frontend
cd frontend

# Ejecutar el servidor de desarrollo
npm run dev
```

El frontend estará disponible en: http://localhost:3000

## ✅ Funcionalidades Implementadas

### 1. Autenticación
- ✓ Registro de usuarios (estudiantes y mentores)
- ✓ Login con email y contraseña
- ✓ Gestión de sesiones con tokens
- ✓ Perfil de usuario

### 2. Análisis FODA
- ✓ Cuestionario FODA interactivo
- ✓ Análisis de fortalezas, debilidades, oportunidades y amenazas
- ✓ Resultados visualizados

### 3. Verificación Social (Sistema de Desbloqueo)
- ✓ Seguimiento en Instagram (@kevinpinto04104)
- ✓ Conexión en LinkedIn (Kevin Eduardo Pinto Acevedo)
- ✓ Sistema de confirmación por honor
- ✓ Desbloqueo progresivo de funcionalidades:
  - Instagram → Videos exclusivos
  - LinkedIn → Mentorías 1:1 y grupales
  - Ambos → Acceso completo

### 4. Feed de Videos (Tipo TikTok)
- ✓ Videos educativos con scroll vertical
- ✓ Sistema de likes
- ✓ Categorización por temas
- ✓ Score de calidad educativa con IA

### 5. Sistema de Mentorías
- ✓ Agendamiento de mentorías 1:1
- ✓ Sesiones grupales
- ✓ Disponibilidad de horarios
- ✓ Temas personalizables
- ✓ URLs de reunión generadas

### 6. Matching de Mentores
- ✓ Recomendaciones basadas en perfil FODA
- ✓ Búsqueda inteligente de mentores
- ✓ Puntuación de compatibilidad

## 🔑 Flujo de Usuario

1. **Registro**: El usuario se registra como estudiante o mentor
2. **FODA**: Completa el cuestionario FODA (opcional)
3. **Verificación Social**: Sigue al mentor en redes sociales para desbloquear funcionalidades
4. **Feed**: Explora videos educativos
5. **Mentorías**: Agenda sesiones con mentores
6. **Matching**: Encuentra mentores compatibles con su perfil

## 📝 Notas Importantes

- El sistema usa almacenamiento en memoria (los datos se pierden al reiniciar)
- La verificación social funciona con sistema de honor (no requiere API real)
- Los videos son placeholders (URLs de ejemplo)
- Las mentorías generan URLs de reunión simuladas

## 🎯 Estado del Proyecto

✅ Backend funcionando correctamente
✅ Frontend funcionando correctamente
✅ Registro y login operativos
✅ Verificación social implementada
✅ Sistema de mentorías completo
✅ Feed de videos funcional
