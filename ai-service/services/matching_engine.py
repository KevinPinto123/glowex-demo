from typing import List, Dict, Optional
import numpy as np

class MatchingEngine:
    """
    Motor de matching inteligente que conecta estudiantes con mentores
    """
    
    def calculate_matches(self, user_profile: Dict, mentors: List[Dict], limit: int = 5) -> List[Dict]:
        """
        Calcula matches entre perfil de usuario y mentores
        Retorna lista ordenada por score de relevancia
        """
        matches = []
        
        user_categories = user_profile.get("categories", {})
        user_interests = user_profile.get("oportunidades", [])
        user_needs = user_profile.get("debilidades", [])
        
        for mentor in mentors:
            # Calcular score de matching
            score = self._calculate_match_score(
                user_categories,
                user_interests,
                user_needs,
                mentor
            )
            
            # Generar razón del match
            reason = self._generate_match_reason(
                user_profile,
                mentor,
                score
            )
            
            matches.append({
                "mentorId": mentor["id"],
                "name": mentor["name"],
                "specialty": mentor["specialty"],
                "score": round(score, 2),
                "reason": reason,
                "avatar": mentor.get("avatar", "")
            })
        
        # Ordenar por score descendente
        matches.sort(key=lambda x: x["score"], reverse=True)
        
        return matches[:limit]
    
    def _calculate_match_score(
        self,
        user_categories: Dict[str, float],
        user_interests: List[str],
        user_needs: List[str],
        mentor: Dict
    ) -> float:
        """
        Calcula score de matching (0-1) usando múltiples factores
        """
        scores = []
        
        # 1. Similitud de categorías (40% del peso) - REEMPLAZADO
        category_score = self._simple_category_similarity(user_categories, mentor.get("categories", {}))
        scores.append(category_score * 0.4)
        
        # 2. Match de intereses con especialidad (30% del peso)
        interest_score = self._interest_match(user_interests, mentor.get("specialties", []))
        scores.append(interest_score * 0.3)
        
        # 3. Capacidad de ayudar con debilidades (30% del peso)
        help_score = self._help_potential(user_needs, mentor.get("can_help_with", []))
        scores.append(help_score * 0.3)
        
        return sum(scores)
    
    def _simple_category_similarity(self, user_cats: Dict[str, float], mentor_cats: Dict[str, float]) -> float:
        """
        REEMPLAZO de similitud coseno - versión simplificada
        """
        if not user_cats or not mentor_cats:
            return 0.0
        
        # Calcular overlap simple
        common_categories = set(user_cats.keys()) & set(mentor_cats.keys())
        total_categories = set(user_cats.keys()) | set(mentor_cats.keys())
        
        if not total_categories:
            return 0.0
        
        # Ponderar por valores de categoría
        similarity_sum = 0.0
        for cat in common_categories:
            user_val = user_cats.get(cat, 0.0)
            mentor_val = mentor_cats.get(cat, 0.0)
            similarity_sum += min(user_val, mentor_val)  # Usar el mínimo como medida de similitud
        
        max_possible = sum(user_cats.values()) + sum(mentor_cats.values())
        
        if max_possible == 0:
            return 0.0
        
        return similarity_sum / max_possible
    
    def _interest_match(self, user_interests: List[str], mentor_specialties: List[str]) -> float:
        """
        Calcula overlap entre intereses del usuario y especialidades del mentor
        """
        if not user_interests or not mentor_specialties:
            return 0.0
        
        # Mapeo de intereses a categorías de especialidad
        interest_to_specialty = {
            'Matemáticas': ['Ingeniería', 'Tecnología', 'Ciencias', 'Programación', 'Analítica'],
            'Comunicación': ['Periodismo', 'Derecho', 'Educación', 'Marketing', 'Recursos Humanos'],
            'Ciencias': ['Medicina', 'Biología', 'Química', 'Farmacia', 'Investigación'],
            'Arte': ['Diseño', 'Arquitectura', 'Comunicación', 'Publicidad', 'Creatividad'],
            'Deportes': ['Educación Física', 'Medicina Deportiva', 'Psicología', 'Coaching'],
            'Tecnología': ['Programación', 'Ingeniería', 'Ciencias', 'Diseño', 'Innovación']
        }
        
        # Normalizar strings para comparación
        interests_lower = [i.lower() for i in user_interests]
        specialties_lower = [s.lower() for s in mentor_specialties]
        
        # Contar matches directos
        direct_matches = sum(1 for interest in interests_lower 
                           if any(interest in spec or spec in interest 
                                 for spec in specialties_lower))
        
        # Contar matches por categorías relacionadas
        category_matches = 0
        for interest in user_interests:
            if interest in interest_to_specialty:
                related_specialties = interest_to_specialty[interest]
                if any(spec in mentor_specialties for spec in related_specialties):
                    category_matches += 1
        
        total_matches = direct_matches + (category_matches * 0.5)  # Peso menor para matches indirectos
        
        return min(total_matches / len(user_interests), 1.0)
    
    def _help_potential(self, user_needs: List[str], mentor_can_help: List[str]) -> float:
        """
        Evalúa qué tan bien el mentor puede ayudar con las necesidades del usuario
        """
        if not user_needs or not mentor_can_help:
            return 0.0
        
        needs_lower = [n.lower() for n in user_needs]
        help_lower = [h.lower() for h in mentor_can_help]
        
        matches = sum(1 for need in needs_lower 
                     if any(need in help_item or help_item in need 
                           for help_item in help_lower))
        
        return matches / len(user_needs)
    
    def _generate_match_reason(self, user_profile: Dict, mentor: Dict, score: float) -> str:
        """
        Genera explicación personalizada del match
        """
        reasons = []
        
        # Analizar fortalezas compartidas
        user_strengths = user_profile.get("fortalezas", [])
        mentor_specialties = mentor.get("specialties", [])
        
        common_areas = [s for s in user_strengths 
                       if any(s.lower() in spec.lower() for spec in mentor_specialties)]
        
        if common_areas:
            reasons.append(f"Comparten interés en {common_areas[0]}")
        
        # Analizar áreas de ayuda
        user_needs = user_profile.get("debilidades", [])
        mentor_help = mentor.get("can_help_with", [])
        
        help_areas = [n for n in user_needs 
                     if any(n.lower() in h.lower() for h in mentor_help)]
        
        if help_areas:
            reasons.append(f"Puede ayudarte con {help_areas[0]}")
        
        # Razón por score
        if score > 0.7:
            reasons.append("Alta compatibilidad de perfil")
        elif score > 0.5:
            reasons.append("Buena compatibilidad de intereses")
        
        # Especialidad del mentor
        if mentor.get("specialty"):
            reasons.append(f"Experto en {mentor['specialty']}")
        
        return " • ".join(reasons[:3]) if reasons else "Mentor recomendado para tu perfil"
    
    def search_mentors(
        self,
        query: str,
        mentors: List[Dict],
        filters: Optional[Dict] = None
    ) -> List[Dict]:
        """
        Búsqueda inteligente de mentores por query y filtros
        """
        results = []
        query_lower = query.lower()
        
        for mentor in mentors:
            # Calcular relevancia
            relevance = 0.0
            
            # Buscar en nombre
            if query_lower in mentor["name"].lower():
                relevance += 0.5
            
            # Buscar en especialidad
            if query_lower in mentor["specialty"].lower():
                relevance += 0.3
            
            # Buscar en especialidades
            for spec in mentor.get("specialties", []):
                if query_lower in spec.lower():
                    relevance += 0.2
                    break
            
            # Aplicar filtros si existen
            if filters:
                if not self._apply_filters(mentor, filters):
                    continue
            
            if relevance > 0:
                results.append({
                    "mentorId": mentor["id"],
                    "name": mentor["name"],
                    "specialty": mentor["specialty"],
                    "score": round(relevance, 2),
                    "reason": f"Coincide con búsqueda: {query}",
                    "avatar": mentor.get("avatar", "")
                })
        
        # Ordenar por relevancia
        results.sort(key=lambda x: x["score"], reverse=True)
        
        return results
    
    def _apply_filters(self, mentor: Dict, filters: Dict) -> bool:
        """
        Aplica filtros a un mentor
        """
        for key, value in filters.items():
            if key in mentor and mentor[key] != value:
                return False
        return True