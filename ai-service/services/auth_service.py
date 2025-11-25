"""
Servicio de autenticación para GLOWEX V2.0
"""
import hashlib
import secrets
from datetime import datetime, timedelta
from typing import Optional, Dict

class AuthService:
    """
    Servicio de autenticación con JWT simulado
    """
    
    def __init__(self):
        self.users = {}  # Almacenamiento temporal de usuarios
        self.sessions = {}  # Sesiones activas
        
    def hash_password(self, password: str) -> str:
        """Hash de contraseña usando SHA256"""
        return hashlib.sha256(password.encode()).hexdigest()
    
    def verify_password(self, password: str, hashed: str) -> bool:
        """Verifica contraseña contra hash"""
        return self.hash_password(password) == hashed
    
    def generate_token(self) -> str:
        """Genera token de sesión"""
        return secrets.token_urlsafe(32)
    
    def register_user(self, email: str, password: str, full_name: str, user_type: str) -> Dict:
        """
        Registra un nuevo usuario
        """
        # Verificar si el email ya existe
        if email in self.users:
            raise ValueError("Email ya registrado")
        
        # Validar tipo de usuario
        if user_type not in ["student", "mentor"]:
            raise ValueError("Tipo de usuario inválido")
        
        # Crear usuario
        user_id = f"user-{secrets.token_hex(8)}"
        hashed_password = self.hash_password(password)
        
        user = {
            "id": user_id,
            "email": email,
            "password": hashed_password,
            "full_name": full_name,
            "user_type": user_type,
            "created_at": datetime.now().isoformat(),
            "is_active": True,
            "foda_completed": False,
            "avatar": f"https://i.pravatar.cc/150?u={user_id}",
            "bio": None,
            "instagram_url": None,
            "linkedin_url": None
        }
        
        self.users[email] = user
        
        # Crear sesión
        token = self.generate_token()
        self.sessions[token] = {
            "user_id": user_id,
            "email": email,
            "expires_at": (datetime.now() + timedelta(days=7)).isoformat()
        }
        
        return {
            "user": self._get_user_profile(user),
            "token": token
        }
    
    def login_user(self, email: str, password: str) -> Dict:
        """
        Inicia sesión de usuario
        """
        # Verificar si el usuario existe
        user = self.users.get(email)
        if not user:
            raise ValueError("Credenciales inválidas")
        
        # Verificar contraseña
        if not self.verify_password(password, user["password"]):
            raise ValueError("Credenciales inválidas")
        
        # Crear sesión
        token = self.generate_token()
        self.sessions[token] = {
            "user_id": user["id"],
            "email": email,
            "expires_at": (datetime.now() + timedelta(days=7)).isoformat()
        }
        
        return {
            "user": self._get_user_profile(user),
            "token": token
        }
    
    def verify_token(self, token: str) -> Optional[Dict]:
        """
        Verifica token de sesión
        """
        session = self.sessions.get(token)
        if not session:
            return None
        
        # Verificar expiración
        expires_at = datetime.fromisoformat(session["expires_at"])
        if datetime.now() > expires_at:
            del self.sessions[token]
            return None
        
        # Obtener usuario
        user = self.users.get(session["email"])
        if not user:
            return None
        
        return self._get_user_profile(user)
    
    def logout_user(self, token: str) -> bool:
        """
        Cierra sesión de usuario
        """
        if token in self.sessions:
            del self.sessions[token]
            return True
        return False
    
    def get_user_by_id(self, user_id: str) -> Optional[Dict]:
        """
        Obtiene usuario por ID
        """
        for user in self.users.values():
            if user["id"] == user_id:
                return self._get_user_profile(user)
        return None
    
    def update_user_profile(self, user_id: str, updates: Dict) -> Dict:
        """
        Actualiza perfil de usuario
        """
        for email, user in self.users.items():
            if user["id"] == user_id:
                # Actualizar campos permitidos
                allowed_fields = ["full_name", "bio", "avatar", "instagram_url", "linkedin_url", "foda_completed"]
                for field in allowed_fields:
                    if field in updates:
                        user[field] = updates[field]
                
                self.users[email] = user
                return self._get_user_profile(user)
        
        raise ValueError("Usuario no encontrado")
    
    def get_user_by_id(self, user_id: str) -> Optional[Dict]:
        """Obtiene un usuario por su ID"""
        for user in self.users.values():
            if user["id"] == user_id:
                return self._get_user_profile(user)
        return None
    
    def _get_user_profile(self, user: Dict) -> Dict:
        """
        Retorna perfil público del usuario (sin contraseña)
        """
        return {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "user_type": user["user_type"],
            "avatar": user.get("avatar"),
            "bio": user.get("bio"),
            "instagram_url": user.get("instagram_url"),
            "linkedin_url": user.get("linkedin_url"),
            "foda_completed": user.get("foda_completed", False),
            "created_at": user["created_at"]
        }
