"""
Modelos de base de datos para GLOWEX V2.0
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr

# ============= MODELOS DE USUARIO =============

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    user_type: str  # "student" o "mentor"

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    id: str
    created_at: datetime
    is_active: bool = True
    foda_completed: bool = False
    
class UserProfile(BaseModel):
    id: str
    email: str
    full_name: str
    user_type: str
    avatar: Optional[str] = None
    bio: Optional[str] = None
    instagram_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    foda_completed: bool = False

# ============= VERIFICACIÓN SOCIAL =============

class SocialVerification(BaseModel):
    user_id: str
    platform: str  # "instagram" o "linkedin"
    profile_url: str
    is_verified: bool = False
    verified_at: Optional[datetime] = None

class SocialVerifyRequest(BaseModel):
    platform: str
    profile_url: str

# ============= VIDEOS Y FEED =============

class VideoBase(BaseModel):
    title: str
    description: str
    category: str
    duration: int  # en segundos

class VideoCreate(VideoBase):
    url: str

class Video(VideoBase):
    id: str
    user_id: str
    url: str
    thumbnail_url: Optional[str] = None
    views: int = 0
    likes: int = 0
    is_educational: bool = True
    ai_score: float = 0.0  # Score de calidad educativa (0-1)
    created_at: datetime
    
class VideoWithUser(Video):
    user_name: str
    user_avatar: Optional[str] = None
    user_type: str

# ============= MENTORÍAS =============

class MentoringSessionBase(BaseModel):
    mentor_id: str
    datetime: datetime
    session_type: str  # "individual" o "grupal"
    topic: str
    duration: int = 60  # minutos

class MentoringSessionCreate(MentoringSessionBase):
    pass

class MentoringSession(MentoringSessionBase):
    id: str
    student_id: Optional[str] = None
    status: str = "scheduled"  # scheduled, completed, cancelled
    meeting_url: Optional[str] = None
    max_participants: int = 1
    current_participants: int = 0
    
class MentorAvailability(BaseModel):
    mentor_id: str
    available_slots: List[datetime]
    session_types: List[str]

# ============= NOTIFICACIONES =============

class Notification(BaseModel):
    id: str
    user_id: str
    title: str
    message: str
    type: str  # "mentoring", "video", "system"
    is_read: bool = False
    created_at: datetime
    action_url: Optional[str] = None
