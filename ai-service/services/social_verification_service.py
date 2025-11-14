"""
Servicio de verificación de redes sociales
"""
from datetime import datetime
from typing import Dict, List

class SocialVerificationService:
    """
    Servicio para verificar seguimiento en redes sociales
    """
    
    # Mentor destacado: Kevin Eduardo Pinto Acevedo
    FEATURED_MENTOR = {
        "name": "Kevin Eduardo Pinto Acevedo",
        "instagram": "https://www.instagram.com/kevinpinto04104/",
        "linkedin": "https://www.linkedin.com/in/kevin-eduardo-pinto-acevedo-19301a306/"
    }
    
    def __init__(self):
        self.verifications = {}  # user_id -> {platform -> verification_data}
        
    def request_verification(self, user_id: str, platform: str, profile_url: str) -> Dict:
        """
        Solicita verificación de seguimiento en red social
        """
        if platform not in ["instagram", "linkedin"]:
            raise ValueError("Plataforma no soportada")
        
        # Inicializar verificaciones del usuario si no existen
        if user_id not in self.verifications:
            self.verifications[user_id] = {}
        
        # Crear verificación
        verification = {
            "platform": platform,
            "profile_url": profile_url,
            "is_verified": False,
            "requested_at": datetime.now().isoformat(),
            "verified_at": None,
            "verification_method": "manual"  # manual, api, honor_system
        }
        
        self.verifications[user_id][platform] = verification
        
        return {
            "message": f"Verificación solicitada para {platform}",
            "next_steps": self._get_verification_instructions(platform),
            "verification": verification
        }
    
    def verify_follow(self, user_id: str, platform: str, honor_system: bool = True) -> Dict:
        """
        Verifica seguimiento (sistema de honor por ahora)
        """
        if user_id not in self.verifications:
            raise ValueError("No hay verificaciones pendientes")
        
        if platform not in self.verifications[user_id]:
            raise ValueError(f"No hay verificación pendiente para {platform}")
        
        # Sistema de honor: confiar en el usuario
        if honor_system:
            self.verifications[user_id][platform]["is_verified"] = True
            self.verifications[user_id][platform]["verified_at"] = datetime.now().isoformat()
            self.verifications[user_id][platform]["verification_method"] = "honor_system"
        
        return {
            "verified": True,
            "platform": platform,
            "unlocked_features": self._get_unlocked_features(user_id)
        }
    
    def get_verification_status(self, user_id: str) -> Dict:
        """
        Obtiene estado de verificaciones del usuario
        """
        if user_id not in self.verifications:
            # Inicializar verificaciones automáticamente
            self.verifications[user_id] = {
                "instagram": {
                    "platform": "instagram",
                    "profile_url": self.FEATURED_MENTOR["instagram"],
                    "is_verified": False,
                    "requested_at": datetime.now().isoformat(),
                    "verified_at": None,
                    "verification_method": "pending"
                },
                "linkedin": {
                    "platform": "linkedin",
                    "profile_url": self.FEATURED_MENTOR["linkedin"],
                    "is_verified": False,
                    "requested_at": datetime.now().isoformat(),
                    "verified_at": None,
                    "verification_method": "pending"
                }
            }
            return {
                "instagram": {
                    "verified": False,
                    "profile_url": self.FEATURED_MENTOR["instagram"]
                },
                "linkedin": {
                    "verified": False,
                    "profile_url": self.FEATURED_MENTOR["linkedin"]
                },
                "all_verified": False,
                "unlocked_features": []
            }
        
        verifications = self.verifications[user_id]
        instagram_verified = verifications.get("instagram", {}).get("is_verified", False)
        linkedin_verified = verifications.get("linkedin", {}).get("is_verified", False)
        
        return {
            "instagram": {
                "verified": instagram_verified,
                "profile_url": self.FEATURED_MENTOR["instagram"]
            },
            "linkedin": {
                "verified": linkedin_verified,
                "profile_url": self.FEATURED_MENTOR["linkedin"]
            },
            "all_verified": instagram_verified and linkedin_verified,
            "unlocked_features": self._get_unlocked_features(user_id)
        }
    
    def _get_verification_instructions(self, platform: str) -> List[str]:
        """
        Retorna instrucciones para verificar seguimiento
        """
        if platform == "instagram":
            return [
                f"1. Sigue a {self.FEATURED_MENTOR['name']} en Instagram",
                f"2. Visita: {self.FEATURED_MENTOR['instagram']}",
                "3. Haz clic en 'Seguir'",
                "4. Vuelve aquí y confirma que seguiste la cuenta"
            ]
        elif platform == "linkedin":
            return [
                f"1. Conecta con {self.FEATURED_MENTOR['name']} en LinkedIn",
                f"2. Visita: {self.FEATURED_MENTOR['linkedin']}",
                "3. Haz clic en 'Conectar'",
                "4. Vuelve aquí y confirma la conexión"
            ]
        return []
    
    def _get_unlocked_features(self, user_id: str) -> List[str]:
        """
        Retorna funcionalidades desbloqueadas según verificaciones
        """
        if user_id not in self.verifications:
            return []
        
        verifications = self.verifications[user_id]
        instagram_verified = verifications.get("instagram", {}).get("is_verified", False)
        linkedin_verified = verifications.get("linkedin", {}).get("is_verified", False)
        
        features = []
        
        if instagram_verified:
            features.extend([
                "Ver videos exclusivos",
                "Acceder a contenido premium"
            ])
        
        if linkedin_verified:
            features.extend([
                "Agendar mentorías 1:1",
                "Participar en mentorías grupales"
            ])
        
        if instagram_verified and linkedin_verified:
            features.extend([
                "Acceso completo a mentorías gratuitas",
                "Prioridad en agendamiento",
                "Certificados de participación"
            ])
        
        return features
    
    def check_feature_access(self, user_id: str, feature: str) -> bool:
        """
        Verifica si el usuario tiene acceso a una funcionalidad
        """
        unlocked = self._get_unlocked_features(user_id)
        
        # Mapeo de features a requisitos
        feature_requirements = {
            "exclusive_videos": ["instagram"],
            "schedule_mentoring": ["linkedin"],
            "group_mentoring": ["linkedin"],
            "free_mentoring": ["instagram", "linkedin"]
        }
        
        if feature not in feature_requirements:
            return True  # Feature sin restricciones
        
        required_platforms = feature_requirements[feature]
        
        if user_id not in self.verifications:
            return False
        
        verifications = self.verifications[user_id]
        
        for platform in required_platforms:
            if not verifications.get(platform, {}).get("is_verified", False):
                return False
        
        return True
