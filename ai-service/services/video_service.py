"""
Servicio de videos y feed TikTok educativo
"""
import secrets
from datetime import datetime
from typing import List, Dict, Optional

class VideoService:
    """
    Servicio para gestión de videos educativos tipo TikTok
    """
    
    def __init__(self):
        self.videos = {}  # video_id -> video_data
        self._init_sample_videos()
        
    def _init_sample_videos(self):
        """Inicializa videos de ejemplo"""
        sample_videos = [
            {
                "title": "Introducción a Python para Principiantes",
                "description": "Aprende los fundamentos de Python en 3 minutos",
                "category": "Programación",
                "duration": 180,
                "url": "https://example.com/video1.mp4",
                "user_id": "mentor-kevin",
                "user_name": "Kevin Eduardo Pinto Acevedo",
                "user_type": "mentor",
                "is_educational": True,
                "ai_score": 0.95
            },
            {
                "title": "Cómo prepararte para la universidad",
                "description": "Tips esenciales para tu ingreso universitario",
                "category": "Orientación Vocacional",
                "duration": 240,
                "url": "https://example.com/video2.mp4",
                "user_id": "mentor-kevin",
                "user_name": "Kevin Eduardo Pinto Acevedo",
                "user_type": "mentor",
                "is_educational": True,
                "ai_score": 0.92
            },
            {
                "title": "Matemáticas: Ecuaciones Cuadráticas",
                "description": "Resuelve ecuaciones cuadráticas paso a paso",
                "category": "Matemáticas",
                "duration": 300,
                "url": "https://example.com/video3.mp4",
                "user_id": "mentor-maria",
                "user_name": "María Torres",
                "user_type": "mentor",
                "is_educational": True,
                "ai_score": 0.88
            }
        ]
        
        for video_data in sample_videos:
            video_id = f"video-{secrets.token_hex(8)}"
            self.videos[video_id] = {
                **video_data,
                "id": video_id,
                "thumbnail_url": f"https://i.pravatar.cc/400?u={video_id}",
                "views": 0,
                "likes": 0,
                "created_at": datetime.now().isoformat()
            }
    
    def create_video(self, user_id: str, video_data: Dict) -> Dict:
        """
        Crea un nuevo video
        """
        video_id = f"video-{secrets.token_hex(8)}"
        
        # Analizar contenido educativo con IA
        ai_score = self._analyze_educational_content(video_data)
        
        video = {
            "id": video_id,
            "user_id": user_id,
            "title": video_data["title"],
            "description": video_data["description"],
            "category": video_data["category"],
            "duration": video_data["duration"],
            "url": video_data["url"],
            "thumbnail_url": video_data.get("thumbnail_url", f"https://i.pravatar.cc/400?u={video_id}"),
            "views": 0,
            "likes": 0,
            "is_educational": ai_score > 0.6,
            "ai_score": ai_score,
            "created_at": datetime.now().isoformat()
        }
        
        self.videos[video_id] = video
        
        return video
    
    def get_feed(self, user_id: Optional[str] = None, limit: int = 20, offset: int = 0) -> List[Dict]:
        """
        Obtiene feed de videos tipo TikTok
        """
        # Ordenar por score educativo y fecha
        sorted_videos = sorted(
            self.videos.values(),
            key=lambda v: (v["ai_score"], v["created_at"]),
            reverse=True
        )
        
        # Filtrar solo videos educativos
        educational_videos = [v for v in sorted_videos if v["is_educational"]]
        
        # Paginación
        paginated = educational_videos[offset:offset + limit]
        
        return paginated
    
    def get_video(self, video_id: str) -> Optional[Dict]:
        """
        Obtiene un video específico
        """
        video = self.videos.get(video_id)
        if video:
            # Incrementar vistas
            video["views"] += 1
        return video
    
    def like_video(self, video_id: str, user_id: str) -> Dict:
        """
        Da like a un video
        """
        video = self.videos.get(video_id)
        if not video:
            raise ValueError("Video no encontrado")
        
        video["likes"] += 1
        return video
    
    def search_videos(self, query: str, category: Optional[str] = None) -> List[Dict]:
        """
        Busca videos por query y categoría
        """
        results = []
        query_lower = query.lower()
        
        for video in self.videos.values():
            # Buscar en título y descripción
            if (query_lower in video["title"].lower() or 
                query_lower in video["description"].lower()):
                
                # Filtrar por categoría si se especifica
                if category and video["category"] != category:
                    continue
                
                results.append(video)
        
        # Ordenar por relevancia (score educativo)
        results.sort(key=lambda v: v["ai_score"], reverse=True)
        
        return results
    
    def get_categories(self) -> List[str]:
        """
        Obtiene lista de categorías disponibles
        """
        categories = set()
        for video in self.videos.values():
            categories.add(video["category"])
        return sorted(list(categories))
    
    def _analyze_educational_content(self, video_data: Dict) -> float:
        """
        Analiza contenido educativo usando IA (simulado)
        
        Criterios:
        - Duración adecuada (30 seg - 5 min): +0.2
        - Palabras clave educativas en título/descripción: +0.3
        - Categoría educativa: +0.2
        - Descripción detallada: +0.3
        """
        score = 0.0
        
        # 1. Duración adecuada (30 seg - 5 min)
        duration = video_data.get("duration", 0)
        if 30 <= duration <= 300:
            score += 0.2
        elif duration > 300:
            score += 0.1  # Penalizar videos muy largos
        
        # 2. Palabras clave educativas
        educational_keywords = [
            "aprende", "tutorial", "cómo", "guía", "explicación",
            "fundamentos", "introducción", "paso a paso", "tips",
            "matemáticas", "ciencias", "programación", "universidad"
        ]
        
        title = video_data.get("title", "").lower()
        description = video_data.get("description", "").lower()
        
        keyword_count = sum(1 for keyword in educational_keywords 
                          if keyword in title or keyword in description)
        
        if keyword_count >= 3:
            score += 0.3
        elif keyword_count >= 1:
            score += 0.15
        
        # 3. Categoría educativa
        educational_categories = [
            "Programación", "Matemáticas", "Ciencias", "Idiomas",
            "Orientación Vocacional", "Emprendimiento", "Arte",
            "Comunicación", "Tecnología"
        ]
        
        category = video_data.get("category", "")
        if category in educational_categories:
            score += 0.2
        
        # 4. Descripción detallada
        description_length = len(description)
        if description_length > 100:
            score += 0.3
        elif description_length > 50:
            score += 0.15
        
        return min(score, 1.0)  # Máximo 1.0
    
    def get_user_videos(self, user_id: str) -> List[Dict]:
        """
        Obtiene videos de un usuario específico
        """
        user_videos = [v for v in self.videos.values() if v["user_id"] == user_id]
        user_videos.sort(key=lambda v: v["created_at"], reverse=True)
        return user_videos
    
    def delete_video(self, video_id: str, user_id: str) -> bool:
        """
        Elimina un video (solo el creador puede eliminarlo)
        """
        video = self.videos.get(video_id)
        if not video:
            return False
        
        if video["user_id"] != user_id:
            raise ValueError("No tienes permiso para eliminar este video")
        
        del self.videos[video_id]
        return True
