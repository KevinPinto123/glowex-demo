"""
Servicio de mentorías y agendamiento
"""
import secrets
from datetime import datetime, timedelta
from typing import List, Dict, Optional

class MentoringService:
    """
    Servicio para gestión de mentorías 1:1 y grupales
    """
    
    def __init__(self):
        self.sessions = {}  # session_id -> session_data
        self.mentor_availability = {}  # mentor_id -> availability_data
        self._init_sample_availability()
        
    def _init_sample_availability(self):
        """Inicializa disponibilidad de ejemplo para Kevin"""
        mentor_id = "mentor-kevin"
        
        # Generar slots disponibles para los próximos 7 días
        available_slots = []
        base_date = datetime.now()
        
        for day in range(1, 8):
            date = base_date + timedelta(days=day)
            # Horarios: 10:00, 14:00, 16:00, 18:00
            for hour in [10, 14, 16, 18]:
                slot = date.replace(hour=hour, minute=0, second=0, microsecond=0)
                available_slots.append(slot.isoformat())
        
        self.mentor_availability[mentor_id] = {
            "mentor_id": mentor_id,
            "mentor_name": "Kevin Eduardo Pinto Acevedo",
            "available_slots": available_slots,
            "session_types": ["individual", "grupal"],
            "topics": [
                "Orientación Vocacional",
                "Programación",
                "Preparación Universitaria",
                "Desarrollo Personal"
            ]
        }
    
    def get_mentor_availability(self, mentor_id: str) -> Optional[Dict]:
        """
        Obtiene disponibilidad de un mentor
        Si no existe, genera disponibilidad automáticamente
        """
        if mentor_id in self.mentor_availability:
            return self.mentor_availability[mentor_id]
        
        # Generar disponibilidad automáticamente para cualquier mentor
        available_slots = []
        base_date = datetime.now()
        
        # Generar slots para los próximos 7 días
        for day in range(1, 8):
            date = base_date + timedelta(days=day)
            # Horarios: 10:00, 14:00, 16:00, 18:00
            for hour in [10, 14, 16, 18]:
                slot = date.replace(hour=hour, minute=0, second=0, microsecond=0)
                available_slots.append(slot.isoformat())
        
        # Obtener nombre del mentor desde la base de datos si es posible
        from database.mock_data import get_mentors_database
        mentors = get_mentors_database()
        mentor_info = next((m for m in mentors if m["id"] == mentor_id), None)
        mentor_name = mentor_info["name"] if mentor_info else "Mentor"
        
        availability = {
            "mentor_id": mentor_id,
            "mentor_name": mentor_name,
            "available_slots": available_slots,
            "session_types": ["individual", "grupal"],
            "topics": [
                "Orientación Vocacional",
                "Programación",
                "Preparación Universitaria",
                "Desarrollo Personal",
                "Tutoría Académica"
            ]
        }
        
        # Guardar para futuras consultas
        self.mentor_availability[mentor_id] = availability
        
        return availability
    
    def schedule_session(
        self,
        student_id: str,
        mentor_id: str,
        datetime_slot: str,
        session_type: str,
        topic: str
    ) -> Dict:
        """
        Agenda una sesión de mentoría
        """
        # Verificar disponibilidad del mentor
        availability = self.mentor_availability.get(mentor_id)
        if not availability:
            raise ValueError("Mentor no encontrado")
        
        if datetime_slot not in availability["available_slots"]:
            raise ValueError("Horario no disponible")
        
        if session_type not in availability["session_types"]:
            raise ValueError("Tipo de sesión no soportado")
        
        # Crear sesión
        session_id = f"session-{secrets.token_hex(8)}"
        
        session = {
            "id": session_id,
            "student_id": student_id,
            "mentor_id": mentor_id,
            "mentor_name": availability["mentor_name"],
            "datetime": datetime_slot,
            "session_type": session_type,
            "topic": topic,
            "duration": 60,  # minutos
            "status": "scheduled",
            "meeting_url": f"https://meet.glowex.com/{session_id}",
            "max_participants": 1 if session_type == "individual" else 10,
            "current_participants": 1,
            "created_at": datetime.now().isoformat()
        }
        
        self.sessions[session_id] = session
        
        # Remover slot de disponibilidad
        availability["available_slots"].remove(datetime_slot)
        
        return session
    
    def get_user_sessions(self, user_id: str, user_type: str = "student") -> List[Dict]:
        """
        Obtiene sesiones de un usuario (estudiante o mentor)
        """
        user_sessions = []
        
        for session in self.sessions.values():
            if user_type == "student" and session["student_id"] == user_id:
                user_sessions.append(session)
            elif user_type == "mentor" and session["mentor_id"] == user_id:
                user_sessions.append(session)
        
        # Ordenar por fecha
        user_sessions.sort(key=lambda s: s["datetime"])
        
        return user_sessions
    
    def get_session(self, session_id: str) -> Optional[Dict]:
        """
        Obtiene detalles de una sesión
        """
        return self.sessions.get(session_id)
    
    def cancel_session(self, session_id: str, user_id: str) -> Dict:
        """
        Cancela una sesión
        """
        session = self.sessions.get(session_id)
        if not session:
            raise ValueError("Sesión no encontrada")
        
        # Verificar que el usuario puede cancelar
        if session["student_id"] != user_id and session["mentor_id"] != user_id:
            raise ValueError("No tienes permiso para cancelar esta sesión")
        
        # Actualizar estado
        session["status"] = "cancelled"
        
        # Devolver slot a disponibilidad
        mentor_id = session["mentor_id"]
        if mentor_id in self.mentor_availability:
            self.mentor_availability[mentor_id]["available_slots"].append(session["datetime"])
            self.mentor_availability[mentor_id]["available_slots"].sort()
        
        return session
    
    def complete_session(self, session_id: str, mentor_id: str) -> Dict:
        """
        Marca una sesión como completada
        """
        session = self.sessions.get(session_id)
        if not session:
            raise ValueError("Sesión no encontrada")
        
        if session["mentor_id"] != mentor_id:
            raise ValueError("Solo el mentor puede completar la sesión")
        
        session["status"] = "completed"
        session["completed_at"] = datetime.now().isoformat()
        
        return session
    
    def join_group_session(self, session_id: str, student_id: str) -> Dict:
        """
        Unirse a una sesión grupal
        """
        session = self.sessions.get(session_id)
        if not session:
            raise ValueError("Sesión no encontrada")
        
        if session["session_type"] != "grupal":
            raise ValueError("Esta no es una sesión grupal")
        
        if session["current_participants"] >= session["max_participants"]:
            raise ValueError("Sesión llena")
        
        session["current_participants"] += 1
        
        return session
    
    def get_upcoming_sessions(self, limit: int = 10) -> List[Dict]:
        """
        Obtiene próximas sesiones públicas (grupales)
        """
        now = datetime.now().isoformat()
        
        upcoming = [
            s for s in self.sessions.values()
            if s["session_type"] == "grupal" and s["datetime"] > now and s["status"] == "scheduled"
        ]
        
        upcoming.sort(key=lambda s: s["datetime"])
        
        return upcoming[:limit]
    
    def create_group_session(
        self,
        mentor_id: str,
        datetime_slot: str,
        topic: str,
        max_participants: int = 10
    ) -> Dict:
        """
        Crea una sesión grupal gratuita
        """
        session_id = f"session-{secrets.token_hex(8)}"
        
        availability = self.mentor_availability.get(mentor_id)
        mentor_name = availability["mentor_name"] if availability else "Mentor"
        
        session = {
            "id": session_id,
            "student_id": None,  # Sesión grupal sin estudiante específico
            "mentor_id": mentor_id,
            "mentor_name": mentor_name,
            "datetime": datetime_slot,
            "session_type": "grupal",
            "topic": topic,
            "duration": 60,
            "status": "scheduled",
            "meeting_url": f"https://meet.glowex.com/{session_id}",
            "max_participants": max_participants,
            "current_participants": 0,
            "created_at": datetime.now().isoformat()
        }
        
        self.sessions[session_id] = session
        
        return session
