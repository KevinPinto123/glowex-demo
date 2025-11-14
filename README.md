# 🌟 GLOWEX - Plataforma de Mentoría Educativa con IA

GLOWEX es una plataforma innovadora que conecta estudiantes con mentores mediante inteligencia artificial, análisis FODA personalizado y un sistema de verificación social gamificado.

## 🚀 Características Principales

### 🎯 Sistema de Matching Inteligente
- Análisis FODA (Fortalezas, Oportunidades, Debilidades, Amenazas)
- Recomendaciones de mentores basadas en IA
- Puntuación de compatibilidad personalizada

### 🔓 Verificación Social Gamificada
- Desbloqueo progresivo de funcionalidades
- Sistema de honor para seguimiento en redes sociales
- Incentivos para conectar con mentores destacados

### 📹 Feed Educativo Tipo TikTok
- Videos educativos de corta duración
- Sistema de puntuación de calidad con IA
- Categorización automática de contenido

### 📅 Sistema de Mentorías
- Agendamiento de sesiones 1:1
- Mentorías grupales gratuitas
- Gestión de disponibilidad en tiempo real
- URLs de reunión generadas automáticamente

## 🛠️ Tecnologías

### Backend
- **Python 3.11**
- **FastAPI** - Framework web moderno y rápido
- **Pydantic** - Validación de datos
- **Scikit-learn** - Machine Learning para matching
- **Uvicorn** - Servidor ASGI

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Estilos utility-first
- **Axios** - Cliente HTTP

## 📦 Instalación

### Prerrequisitos
- Python 3.11+
- Node.js 18+
- npm o yarn

### Backend

```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependencias
cd ai-service
pip install -r requirements.txt

# Ejecutar servidor
python main.py
```

El backend estará disponible en: http://localhost:8000

### Frontend

```bash
# Instalar dependencias
cd frontend
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

El frontend estará disponible en: http://localhost:3000

## 🎮 Uso

1. **Registro**: Crea una cuenta como estudiante o mentor
2. **Análisis FODA**: Completa el cuestionario para obtener tu perfil
3. **Verificación Social**: Sigue al mentor destacado en redes sociales
4. **Explora**: Navega por el feed de videos educativos
5. **Conecta**: Agenda mentorías con expertos en tu área

## 🔑 Funcionalidades Desbloqueables

| Acción | Desbloquea |
|--------|------------|
| Seguir en Instagram | Videos exclusivos, Contenido premium |
| Conectar en LinkedIn | Mentorías 1:1, Sesiones grupales |
| Ambas verificaciones | Acceso completo, Certificados, Prioridad |

## 📚 Documentación API

Una vez ejecutado el backend, accede a la documentación interactiva:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🏗️ Estructura del Proyecto

```
glowex-demo/
├── ai-service/              # Backend Python/FastAPI
│   ├── database/           # Modelos y datos mock
│   ├── services/           # Lógica de negocio
│   │   ├── auth_service.py
│   │   ├── foda_analyzer.py
│   │   ├── matching_engine.py
│   │   ├── mentoring_service.py
│   │   ├── social_verification_service.py
│   │   └── video_service.py
│   ├── main.py            # Punto de entrada
│   └── requirements.txt
│
├── frontend/               # Frontend React/TypeScript
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   │   ├── auth/
│   │   │   ├── feed/
│   │   │   ├── mentoring/
│   │   │   └── social/
│   │   ├── services/      # API clients
│   │   └── types/         # TypeScript types
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas de Desarrollo

- El sistema usa almacenamiento en memoria (los datos se reinician al cerrar)
- La verificación social funciona con sistema de honor
- Los videos son placeholders para demostración
- Las URLs de reunión son simuladas

## 👨‍💻 Autor

**Kevin Eduardo Pinto Acevedo**
- Instagram: [@kevinpinto04104](https://www.instagram.com/kevinpinto04104/)
- LinkedIn: [Kevin Eduardo Pinto Acevedo](https://www.linkedin.com/in/kevin-eduardo-pinto-acevedo-19301a306/)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🌟 Agradecimientos

- A todos los mentores que inspiran a la próxima generación
- A la comunidad de código abierto
- A los estudiantes que buscan crecer y aprender

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!
