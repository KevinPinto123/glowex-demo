from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List, Dict, Optional
import uvicorn

from services.foda_analyzer import FODAAnalyzer
from services.matching_engine import MatchingEngine
from services.auth_service import AuthService
from services.social_verification_service import SocialVerificationService
from services.video_service import VideoService
from services.mentoring_service import MentoringService
from database.mock_data import get_mentors_database

app = FastAPI(title="GLOWEX AI Service V2.0", version="2.0.0")

# CORS para desarrollo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inicializar servicios
foda_analyzer = FODAAnalyzer()
matching_engine = MatchingEngine()
auth_service = AuthService()
social_service = SocialVerificationService()
video_service = VideoService()
mentoring_service = MentoringService()
chat_service = ChatService()

# Modelos Pydantic
class FODAResponse(BaseModel):
    userId: str
    answers: Dict[str, List[str]]

class FODAProfile(BaseModel):
    userId: str
    fortalezas: List[str]
    debilidades: List[str]
    oportunidades: List[str]
    amenazas: List[str]
    categories: Dict[str, float]

class MentorMatch(BaseModel):
    mentorId: str
    name: str
    specialty: str
    score: float
    reason: str
    avatar: str

class SearchRequest(BaseModel):
    query: str
    filters: Optional[Dict] = None

# ============= MODELOS DE AUTENTICACIÓN =============

class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    user_type: str  # "student" o "mentor"

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# ============= MODELOS DE CHAT =============

class MessageCreate(BaseModel):
    receiver_id: str
    content: str

class Message(BaseModel):
    id: str
    conversation_id: str
    sender_id: str
    receiver_id: str
    content: str
    created_at: str
    is_read: bool

class Conversation(BaseModel):
    id: str
    participants: List[str]
    other_user_id: str
    created_at: str
    last_message_at: Optional[str]
    last_message: Optional[Dict]
    unread_count: int

# ============= MODELOS DE VERIFICACIÓN SOCIAL =============

class SocialVerifyRequest(BaseModel):
    platform: str
    profile_url: str

class SocialConfirmRequest(BaseModel):
    platform: str

# ============= MODELOS DE VIDEO =============

class VideoCreateRequest(BaseModel):
    title: str
    description: str
    category: str
    duration: int
    url: str
    thumbnail_url: Optional[str] = None

# ============= MODELOS DE MENTORÍA =============

class SessionScheduleRequest(BaseModel):
    mentor_id: str
    datetime_slot: str
    session_type: str
    topic: str

class GroupSessionCreateRequest(BaseModel):
    datetime_slot: str
    topic: str
    max_participants: int = 10

@app.get("/")
def root():
    return {
        "service": "GLOWEX AI Service",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/ai/foda/analyze", response_model=FODAProfile)
def analyze_foda(response: FODAResponse):
    """
    Procesa las respuestas del cuestionario FODA y genera perfil estructurado
    """
    try:
        profile = foda_analyzer.analyze(response.userId, response.answers)
        return profile
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/ai/foda/profile/{userId}", response_model=FODAProfile)
def get_foda_profile(userId: str):
    """
    Obtiene el perfil FODA de un usuario
    """
    try:
        profile = foda_analyzer.get_profile(userId)
        if not profile:
            raise HTTPException(status_code=404, detail="Perfil FODA no encontrado")
        return profile
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/ai/matching/{userId}", response_model=List[MentorMatch])
def get_matching_recommendations(userId: str, limit: int = 5):
    """
    Obtiene recomendaciones de mentores basadas en perfil FODA del usuario
    """
    try:
        # Obtener perfil FODA del usuario (simulado por ahora)
        user_profile = foda_analyzer.get_profile(userId)
        
        if not user_profile:
            raise HTTPException(status_code=404, detail="Usuario no encontrado")
        
        # Obtener mentores
        mentors = get_mentors_database()
        
        # Calcular matches
        matches = matching_engine.calculate_matches(user_profile, mentors, limit)
        
        return matches
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/mentors/search", response_model=List[MentorMatch])
def search_mentors(request: SearchRequest):
    """
    Búsqueda inteligente de mentores por query y filtros
    """
    try:
        mentors = get_mentors_database()
        results = matching_engine.search_mentors(
            request.query, 
            mentors, 
            request.filters
        )
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/ai/foda/questions")
def get_foda_questions():
    """
    Retorna el cuestionario FODA estructurado
    """
    return foda_analyzer.get_questions()

# ============= HELPER FUNCTIONS =============

def get_current_user(authorization: Optional[str] = Header(None)):
    """Obtiene usuario actual desde token"""
    if not authorization:
        raise HTTPException(status_code=401, detail="No autorizado")
    
    # Extraer token (formato: "Bearer <token>")
    try:
        token = authorization.split(" ")[1] if " " in authorization else authorization
    except:
        raise HTTPException(status_code=401, detail="Token inválido")
    
    user = auth_service.verify_token(token)
    if not user:
        raise HTTPException(status_code=401, detail="Token inválido o expirado")
    
    return user

# ============= ENDPOINTS DE AUTENTICACIÓN =============

@app.post("/api/auth/register")
def register(request: RegisterRequest):
    """Registra un nuevo usuario"""
    try:
        result = auth_service.register_user(
            email=request.email,
            password=request.password,
            full_name=request.full_name,
            user_type=request.user_type
        )
        return {
            "success": True,
            "message": "Usuario registrado exitosamente",
            "data": result
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/auth/login")
def login(request: LoginRequest):
    """Inicia sesión de usuario"""
    try:
        result = auth_service.login_user(
            email=request.email,
            password=request.password
        )
        return {
            "success": True,
            "message": "Login exitoso",
            "data": result
        }
    except ValueError as e:
        raise HTTPException(status_code=401, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/auth/me")
def get_current_user_profile(authorization: Optional[str] = Header(None)):
    """Obtiene perfil del usuario actual"""
    user = get_current_user(authorization)
    return {"success": True, "data": user}

@app.post("/api/auth/logout")
def logout(authorization: Optional[str] = Header(None)):
    """Cierra sesión del usuario"""
    try:
        token = authorization.split(" ")[1] if authorization and " " in authorization else authorization
        auth_service.logout_user(token)
        return {"success": True, "message": "Sesión cerrada"}
    except:
        raise HTTPException(status_code=400, detail="Error al cerrar sesión")

@app.put("/api/auth/profile")
def update_profile(updates: Dict, authorization: Optional[str] = Header(None)):
    """Actualiza perfil del usuario"""
    user = get_current_user(authorization)
    try:
        updated_user = auth_service.update_user_profile(user["id"], updates)
        return {"success": True, "data": updated_user}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# ============= ENDPOINTS DE VERIFICACIÓN SOCIAL =============

@app.post("/api/social/verify")
def request_social_verification(
    request: SocialVerifyRequest,
    authorization: Optional[str] = Header(None)
):
    """Solicita verificación de seguimiento en redes sociales"""
    user = get_current_user(authorization)
    try:
        result = social_service.request_verification(
            user_id=user["id"],
            platform=request.platform,
            profile_url=request.profile_url
        )
        return {"success": True, "data": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/social/confirm")
def confirm_social_follow(
    request: SocialConfirmRequest,
    authorization: Optional[str] = Header(None)
):
    """Confirma que el usuario siguió la cuenta (sistema de honor)"""
    user = get_current_user(authorization)
    try:
        result = social_service.verify_follow(
            user_id=user["id"],
            platform=request.platform,
            honor_system=True
        )
        return {"success": True, "data": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/social/status")
def get_social_verification_status(authorization: Optional[str] = Header(None)):
    """Obtiene estado de verificaciones sociales del usuario"""
    user = get_current_user(authorization)
    status = social_service.get_verification_status(user["id"])
    return {"success": True, "data": status}

@app.get("/api/social/featured-mentor")
def get_featured_mentor():
    """Obtiene información del mentor destacado"""
    return {
        "success": True,
        "data": social_service.FEATURED_MENTOR
    }

# ============= ENDPOINTS DE VIDEOS (FEED TIKTOK) =============

@app.get("/api/feed/videos")
def get_video_feed(
    limit: int = 20,
    offset: int = 0,
    authorization: Optional[str] = Header(None)
):
    """Obtiene feed de videos tipo TikTok"""
    user = get_current_user(authorization) if authorization else None
    user_id = user["id"] if user else None
    
    videos = video_service.get_feed(user_id=user_id, limit=limit, offset=offset)
    return {"success": True, "data": videos, "count": len(videos)}

@app.post("/api/feed/upload")
def upload_video(
    request: VideoCreateRequest,
    authorization: Optional[str] = Header(None)
):
    """Sube un nuevo video educativo"""
    user = get_current_user(authorization)
    
    try:
        video = video_service.create_video(
            user_id=user["id"],
            video_data=request.dict()
        )
        return {"success": True, "message": "Video subido exitosamente", "data": video}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/feed/video/{video_id}")
def get_video_details(video_id: str):
    """Obtiene detalles de un video específico"""
    video = video_service.get_video(video_id)
    if not video:
        raise HTTPException(status_code=404, detail="Video no encontrado")
    return {"success": True, "data": video}

@app.post("/api/feed/video/{video_id}/like")
def like_video(video_id: str, authorization: Optional[str] = Header(None)):
    """Da like a un video"""
    user = get_current_user(authorization)
    try:
        video = video_service.like_video(video_id, user["id"])
        return {"success": True, "data": video}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))

@app.get("/api/feed/search")
def search_videos(query: str, category: Optional[str] = None):
    """Busca videos por query y categoría"""
    videos = video_service.search_videos(query, category)
    return {"success": True, "data": videos, "count": len(videos)}

@app.get("/api/feed/categories")
def get_video_categories():
    """Obtiene lista de categorías de videos"""
    categories = video_service.get_categories()
    return {"success": True, "data": categories}

@app.get("/api/feed/my-videos")
def get_my_videos(authorization: Optional[str] = Header(None)):
    """Obtiene videos del usuario actual"""
    user = get_current_user(authorization)
    videos = video_service.get_user_videos(user["id"])
    return {"success": True, "data": videos, "count": len(videos)}

@app.delete("/api/feed/video/{video_id}")
def delete_video(video_id: str, authorization: Optional[str] = Header(None)):
    """Elimina un video"""
    user = get_current_user(authorization)
    try:
        video_service.delete_video(video_id, user["id"])
        return {"success": True, "message": "Video eliminado"}
    except ValueError as e:
        raise HTTPException(status_code=403, detail=str(e))

# ============= ENDPOINTS DE MENTORÍAS =============

@app.get("/api/mentoring/availability/{mentor_id}")
def get_mentor_availability(mentor_id: str):
    """Obtiene disponibilidad de un mentor"""
    try:
        availability = mentoring_service.get_mentor_availability(mentor_id)
        if not availability:
            # Si no hay disponibilidad, generar una automáticamente
            availability = mentoring_service.get_mentor_availability(mentor_id)
        return {"success": True, "data": availability}
    except Exception as e:
        # En caso de error, generar disponibilidad por defecto
        availability = mentoring_service.get_mentor_availability(mentor_id)
        return {"success": True, "data": availability}

@app.post("/api/mentoring/schedule")
def schedule_mentoring_session(
    request: SessionScheduleRequest,
    authorization: Optional[str] = Header(None)
):
    """Agenda una sesión de mentoría"""
    user = get_current_user(authorization)
    
    # Verificar acceso según verificación social
    if request.session_type == "individual":
        if not social_service.check_feature_access(user["id"], "schedule_mentoring"):
            raise HTTPException(
                status_code=403,
                detail="Debes seguir al mentor en LinkedIn para agendar mentorías 1:1"
            )
    
    try:
        session = mentoring_service.schedule_session(
            student_id=user["id"],
            mentor_id=request.mentor_id,
            datetime_slot=request.datetime_slot,
            session_type=request.session_type,
            topic=request.topic
        )
        return {"success": True, "message": "Sesión agendada exitosamente", "data": session}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/mentoring/my-sessions")
def get_my_sessions(authorization: Optional[str] = Header(None)):
    """Obtiene sesiones del usuario actual"""
    user = get_current_user(authorization)
    sessions = mentoring_service.get_user_sessions(user["id"], user["user_type"])
    return {"success": True, "data": sessions, "count": len(sessions)}

@app.get("/api/mentoring/session/{session_id}")
def get_session_details(session_id: str, authorization: Optional[str] = Header(None)):
    """Obtiene detalles de una sesión"""
    user = get_current_user(authorization)
    session = mentoring_service.get_session(session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Sesión no encontrada")
    return {"success": True, "data": session}

@app.post("/api/mentoring/session/{session_id}/cancel")
def cancel_session(session_id: str, authorization: Optional[str] = Header(None)):
    """Cancela una sesión"""
    user = get_current_user(authorization)
    try:
        session = mentoring_service.cancel_session(session_id, user["id"])
        return {"success": True, "message": "Sesión cancelada", "data": session}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/mentoring/session/{session_id}/complete")
def complete_session(session_id: str, authorization: Optional[str] = Header(None)):
    """Marca una sesión como completada (solo mentores)"""
    user = get_current_user(authorization)
    if user["user_type"] != "mentor":
        raise HTTPException(status_code=403, detail="Solo mentores pueden completar sesiones")
    
    try:
        session = mentoring_service.complete_session(session_id, user["id"])
        return {"success": True, "message": "Sesión completada", "data": session}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/mentoring/session/{session_id}/join")
def join_group_session(session_id: str, authorization: Optional[str] = Header(None)):
    """Unirse a una sesión grupal"""
    user = get_current_user(authorization)
    
    # Verificar acceso
    if not social_service.check_feature_access(user["id"], "group_mentoring"):
        raise HTTPException(
            status_code=403,
            detail="Debes seguir al mentor en LinkedIn para unirte a mentorías grupales"
        )
    
    try:
        session = mentoring_service.join_group_session(session_id, user["id"])
        return {"success": True, "message": "Te uniste a la sesión", "data": session}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/mentoring/upcoming")
def get_upcoming_sessions(limit: int = 10):
    """Obtiene próximas sesiones grupales públicas"""
    sessions = mentoring_service.get_upcoming_sessions(limit)
    return {"success": True, "data": sessions, "count": len(sessions)}

@app.post("/api/mentoring/create-group")
def create_group_session(
    request: GroupSessionCreateRequest,
    authorization: Optional[str] = Header(None)
):
    """Crea una sesión grupal (solo mentores)"""
    user = get_current_user(authorization)
    if user["user_type"] != "mentor":
        raise HTTPException(status_code=403, detail="Solo mentores pueden crear sesiones grupales")
    
    try:
        session = mentoring_service.create_group_session(
            mentor_id=user["id"],
            datetime_slot=request.datetime_slot,
            topic=request.topic,
            max_participants=request.max_participants
        )
        return {"success": True, "message": "Sesión grupal creada", "data": session}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= ENDPOINTS DE CHAT =============

@app.get("/api/chat/conversations")
def get_conversations(authorization: Optional[str] = Header(None)):
    """
    Obtiene todas las conversaciones del usuario autenticado
    """
    try:
        user = get_current_user(authorization)
        conversations = chat_service.get_conversations(user["id"])
        return {"success": True, "data": conversations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/chat/conversation/{conversation_id}/messages")
def get_messages(conversation_id: str, authorization: Optional[str] = Header(None), limit: int = 50):
    """
    Obtiene los mensajes de una conversación
    """
    try:
        user = get_current_user(authorization)
        messages = chat_service.get_messages(conversation_id, user["id"], limit)
        return {"success": True, "data": messages}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat/send")
def send_message(message_data: MessageCreate, authorization: Optional[str] = Header(None)):
    """
    Envía un mensaje a otro usuario
    """
    try:
        user = get_current_user(authorization)
        message = chat_service.send_message(
            sender_id=user["id"],
            receiver_id=message_data.receiver_id,
            content=message_data.content
        )
        return {"success": True, "data": message}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat/conversation/{conversation_id}/read")
def mark_conversation_read(conversation_id: str, authorization: Optional[str] = Header(None)):
    """
    Marca todos los mensajes de una conversación como leídos
    """
    try:
        user = get_current_user(authorization)
        chat_service.mark_as_read(conversation_id, user["id"])
        return {"success": True}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/auth/user/{user_id}")
def get_user_info(user_id: str, authorization: Optional[str] = Header(None)):
    """
    Obtiene información de un usuario por ID
    """
    try:
        # Verificar autenticación
        get_current_user(authorization)
        
        # Buscar usuario en el servicio de autenticación
        user = auth_service.get_user_by_id(user_id)
        if not user:
            raise HTTPException(status_code=404, detail="Usuario no encontrado")
        
        return {
            "success": True,
            "data": {
                "id": user["id"],
                "full_name": user["full_name"],
                "email": user["email"],
                "user_type": user["user_type"],
                "avatar": user.get("avatar"),
                "bio": user.get("bio"),
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    print("=" * 60)
    print("🚀 GLOWEX V2.0 - Backend AI Service")
    print("=" * 60)
    print(f"📍 URL: http://localhost:8000")
    print(f"📚 Docs: http://localhost:8000/docs")
    print(f"✅ Health: http://localhost:8000/health")
    print("=" * 60)
    print()
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
