from typing import Dict, List
import json

class FODAAnalyzer:
    """
    Analizador de respuestas FODA que genera perfiles estructurados
    """
    
    def __init__(self):
        self.profiles = {}  # Almacenamiento temporal de perfiles
        self.questions = self._load_questions()
        
    def _load_questions(self) -> List[Dict]:
        """
        Cuestionario FODA de 10 preguntas
        """
        return [
            {
                "id": "q1",
                "category": "fortalezas",
                "question": "¿En qué materias o actividades escolares destacas más?",
                "type": "multiple",
                "options": ["Matemáticas", "Comunicación", "Ciencias", "Arte", "Deportes", "Tecnología"]
            },
            {
                "id": "q2",
                "category": "fortalezas",
                "question": "¿Qué habilidades personales consideras tus mayores fortalezas?",
                "type": "multiple",
                "options": ["Liderazgo", "Creatividad", "Trabajo en equipo", "Resolución de problemas", "Comunicación", "Organización"]
            },
            {
                "id": "q3",
                "category": "debilidades",
                "question": "¿En qué áreas sientes que necesitas más apoyo?",
                "type": "multiple",
                "options": ["Matemáticas", "Lectura", "Ciencias", "Idiomas", "Tecnología", "Gestión del tiempo"]
            },
            {
                "id": "q4",
                "category": "debilidades",
                "question": "¿Qué te impide alcanzar tus metas académicas?",
                "type": "multiple",
                "options": ["Falta de recursos", "Dificultad para concentrarme", "Falta de motivación", "No sé cómo estudiar", "Problemas personales", "Falta de apoyo"]
            },
            {
                "id": "q5",
                "category": "oportunidades",
                "question": "¿Qué áreas te gustaría explorar o desarrollar?",
                "type": "multiple",
                "options": ["Programación", "Diseño", "Emprendimiento", "Ciencias", "Arte", "Deportes"]
            },
            {
                "id": "q6",
                "category": "oportunidades",
                "question": "¿Qué tipo de mentor te gustaría tener?",
                "type": "multiple",
                "options": ["Profesional en tecnología", "Emprendedor", "Artista", "Científico", "Deportista", "Educador"]
            },
            {
                "id": "q7",
                "category": "amenazas",
                "question": "¿Qué obstáculos enfrentas en tu entorno?",
                "type": "multiple",
                "options": ["Falta de recursos económicos", "Distancia a centros educativos", "Inseguridad", "Falta de internet", "Presión familiar", "Falta de oportunidades"]
            },
            {
                "id": "q8",
                "category": "oportunidades",
                "question": "¿Cuál es tu objetivo principal a corto plazo?",
                "type": "single",
                "options": ["Mejorar mis notas", "Aprender nuevas habilidades", "Conseguir una beca", "Prepararme para la universidad", "Desarrollar un proyecto", "Encontrar orientación vocacional"]
            },
            {
                "id": "q9",
                "category": "fortalezas",
                "question": "¿Cuánto tiempo puedes dedicar al aprendizaje extra?",
                "type": "single",
                "options": ["1-2 horas/semana", "3-5 horas/semana", "6-10 horas/semana", "Más de 10 horas/semana"]
            },
            {
                "id": "q10",
                "category": "oportunidades",
                "question": "¿Qué formato de mentoría prefieres?",
                "type": "single",
                "options": ["Virtual", "Presencial", "Híbrido", "Asíncrono (mensajes)"]
            }
        ]
    
    def get_questions(self) -> List[Dict]:
        """Retorna el cuestionario completo"""
        return self.questions
    
    def analyze(self, user_id: str, answers: Dict[str, List[str]]) -> Dict:
        """
        Analiza las respuestas y genera perfil FODA estructurado
        """
        # Categorizar respuestas
        fortalezas = []
        debilidades = []
        oportunidades = []
        amenazas = []
        
        for question_id, selected_options in answers.items():
            question = next((q for q in self.questions if q["id"] == question_id), None)
            if not question:
                continue
                
            category = question["category"]
            
            if category == "fortalezas":
                fortalezas.extend(selected_options)
            elif category == "debilidades":
                debilidades.extend(selected_options)
            elif category == "oportunidades":
                oportunidades.extend(selected_options)
            elif category == "amenazas":
                amenazas.extend(selected_options)
        
        # Calcular categorías de interés
        categories = self._calculate_categories(answers)
        
        # Crear perfil
        profile = {
            "userId": user_id,
            "fortalezas": fortalezas,
            "debilidades": debilidades,
            "oportunidades": oportunidades,
            "amenazas": amenazas,
            "categories": categories
        }
        
        # Guardar perfil
        self.profiles[user_id] = profile
        
        return profile
    
    def _calculate_categories(self, answers: Dict[str, List[str]]) -> Dict[str, float]:
        """
        Calcula scores por categoría de interés basado en respuestas
        """
        categories = {
            "tecnologia": 0.0,
            "ciencias": 0.0,
            "arte": 0.0,
            "deportes": 0.0,
            "emprendimiento": 0.0,
            "comunicacion": 0.0
        }
        
        # Mapeo de respuestas a categorías
        category_mapping = {
            "Matemáticas": ["tecnologia", "ciencias"],
            "Tecnología": ["tecnologia"],
            "Programación": ["tecnologia"],
            "Ciencias": ["ciencias"],
            "Científico": ["ciencias"],
            "Arte": ["arte"],
            "Diseño": ["arte"],
            "Artista": ["arte"],
            "Deportes": ["deportes"],
            "Deportista": ["deportes"],
            "Emprendimiento": ["emprendimiento"],
            "Emprendedor": ["emprendimiento"],
            "Comunicación": ["comunicacion"],
            "Liderazgo": ["comunicacion", "emprendimiento"]
        }
        
        # Contar menciones
        total_mentions = 0
        for selected_options in answers.values():
            for option in selected_options:
                if option in category_mapping:
                    for cat in category_mapping[option]:
                        categories[cat] += 1
                        total_mentions += 1
        
        # Normalizar scores (0-1)
        if total_mentions > 0:
            for cat in categories:
                categories[cat] = round(categories[cat] / total_mentions, 2)
        
        return categories
    
    def get_profile(self, user_id: str) -> Dict:
        """Obtiene el perfil FODA de un usuario"""
        return self.profiles.get(user_id)
