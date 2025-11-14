"""
Base de datos mock de mentores con especialidades diversas
"""

def get_mentors_database():
    """Retorna lista de 50+ mentores con perfiles completos"""
    return [
        {
            "id": "m1",
            "name": "Carlos Mendoza",
            "specialty": "Programación Web",
            "specialties": ["Python", "JavaScript", "React", "Desarrollo Web"],
            "can_help_with": ["Tecnología", "Programación", "Matemáticas"],
            "categories": {"tecnologia": 0.9, "ciencias": 0.3, "emprendimiento": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=12"
        },
        {
            "id": "m2",
            "name": "María Torres",
            "specialty": "Diseño UX/UI",
            "specialties": ["Diseño", "Arte Digital", "Creatividad"],
            "can_help_with": ["Arte", "Diseño", "Creatividad"],
            "categories": {"arte": 0.9, "tecnologia": 0.5, "comunicacion": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=5"
        },
        {
            "id": "m3",
            "name": "José Ramírez",
            "specialty": "Matemáticas Avanzadas",
            "specialties": ["Matemáticas", "Física", "Ciencias"],
            "can_help_with": ["Matemáticas", "Ciencias", "Resolución de problemas"],
            "categories": {"ciencias": 0.9, "tecnologia": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=33"
        },
        {
            "id": "m4",
            "name": "Ana Flores",
            "specialty": "Emprendimiento Social",
            "specialties": ["Emprendimiento", "Liderazgo", "Negocios"],
            "can_help_with": ["Emprendimiento", "Liderazgo", "Organización"],
            "categories": {"emprendimiento": 0.9, "comunicacion": 0.7},
            "avatar": "https://i.pravatar.cc/150?img=9"
        },
        {
            "id": "m5",
            "name": "Luis García",
            "specialty": "Ciencias Naturales",
            "specialties": ["Biología", "Química", "Ciencias"],
            "can_help_with": ["Ciencias", "Lectura", "Investigación"],
            "categories": {"ciencias": 0.95, "comunicacion": 0.3},
            "avatar": "https://i.pravatar.cc/150?img=15"
        },
        {
            "id": "m6",
            "name": "Patricia Vega",
            "specialty": "Comunicación y Oratoria",
            "specialties": ["Comunicación", "Liderazgo", "Presentaciones"],
            "can_help_with": ["Comunicación", "Trabajo en equipo", "Liderazgo"],
            "categories": {"comunicacion": 0.9, "emprendimiento": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=20"
        },
        {
            "id": "m7",
            "name": "Roberto Silva",
            "specialty": "Inteligencia Artificial",
            "specialties": ["IA", "Machine Learning", "Python", "Tecnología"],
            "can_help_with": ["Tecnología", "Programación", "Matemáticas"],
            "categories": {"tecnologia": 0.95, "ciencias": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=51"
        },
        {
            "id": "m8",
            "name": "Carmen López",
            "specialty": "Arte y Cultura",
            "specialties": ["Arte", "Pintura", "Historia del Arte"],
            "can_help_with": ["Arte", "Creatividad", "Expresión"],
            "categories": {"arte": 0.95, "comunicacion": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=23"
        },
        {
            "id": "m9",
            "name": "Diego Morales",
            "specialty": "Deportes y Bienestar",
            "specialties": ["Deportes", "Salud", "Motivación"],
            "can_help_with": ["Deportes", "Organización", "Motivación"],
            "categories": {"deportes": 0.9, "comunicacion": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=68"
        },
        {
            "id": "m10",
            "name": "Sofía Ruiz",
            "specialty": "Idiomas y Literatura",
            "specialties": ["Inglés", "Literatura", "Comunicación"],
            "can_help_with": ["Idiomas", "Lectura", "Comunicación"],
            "categories": {"comunicacion": 0.9, "arte": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=31"
        },
        {
            "id": "m11",
            "name": "Fernando Castro",
            "specialty": "Robótica y Electrónica",
            "specialties": ["Robótica", "Electrónica", "Arduino", "Tecnología"],
            "can_help_with": ["Tecnología", "Ciencias", "Resolución de problemas"],
            "categories": {"tecnologia": 0.9, "ciencias": 0.7},
            "avatar": "https://i.pravatar.cc/150?img=70"
        },
        {
            "id": "m12",
            "name": "Gabriela Sánchez",
            "specialty": "Marketing Digital",
            "specialties": ["Marketing", "Redes Sociales", "Emprendimiento"],
            "can_help_with": ["Emprendimiento", "Comunicación", "Tecnología"],
            "categories": {"emprendimiento": 0.8, "tecnologia": 0.6, "comunicacion": 0.7},
            "avatar": "https://i.pravatar.cc/150?img=44"
        },
        {
            "id": "m13",
            "name": "Andrés Paredes",
            "specialty": "Física y Astronomía",
            "specialties": ["Física", "Astronomía", "Matemáticas"],
            "can_help_with": ["Ciencias", "Matemáticas", "Investigación"],
            "categories": {"ciencias": 0.95, "tecnologia": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=56"
        },
        {
            "id": "m14",
            "name": "Valeria Núñez",
            "specialty": "Psicología Educativa",
            "specialties": ["Psicología", "Orientación", "Motivación"],
            "can_help_with": ["Motivación", "Organización", "Gestión del tiempo"],
            "categories": {"comunicacion": 0.8, "emprendimiento": 0.3},
            "avatar": "https://i.pravatar.cc/150?img=38"
        },
        {
            "id": "m15",
            "name": "Ricardo Herrera",
            "specialty": "Desarrollo de Videojuegos",
            "specialties": ["Videojuegos", "Unity", "C#", "Programación"],
            "can_help_with": ["Tecnología", "Programación", "Creatividad"],
            "categories": {"tecnologia": 0.9, "arte": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=59"
        },
        {
            "id": "m16",
            "name": "Mónica Delgado",
            "specialty": "Química Aplicada",
            "specialties": ["Química", "Laboratorio", "Ciencias"],
            "can_help_with": ["Ciencias", "Matemáticas", "Investigación"],
            "categories": {"ciencias": 0.9, "tecnologia": 0.3},
            "avatar": "https://i.pravatar.cc/150?img=47"
        },
        {
            "id": "m17",
            "name": "Pablo Ortiz",
            "specialty": "Música y Producción",
            "specialties": ["Música", "Producción Musical", "Arte"],
            "can_help_with": ["Arte", "Creatividad", "Tecnología"],
            "categories": {"arte": 0.9, "tecnologia": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=52"
        },
        {
            "id": "m18",
            "name": "Laura Jiménez",
            "specialty": "Arquitectura Sostenible",
            "specialties": ["Arquitectura", "Diseño", "Sostenibilidad"],
            "can_help_with": ["Arte", "Ciencias", "Creatividad"],
            "categories": {"arte": 0.7, "ciencias": 0.6, "emprendimiento": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=29"
        },
        {
            "id": "m19",
            "name": "Javier Campos",
            "specialty": "Ciberseguridad",
            "specialties": ["Seguridad", "Hacking Ético", "Redes"],
            "can_help_with": ["Tecnología", "Programación", "Resolución de problemas"],
            "categories": {"tecnologia": 0.95, "ciencias": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=60"
        },
        {
            "id": "m20",
            "name": "Elena Vargas",
            "specialty": "Fotografía Digital",
            "specialties": ["Fotografía", "Edición", "Arte Visual"],
            "can_help_with": ["Arte", "Creatividad", "Tecnología"],
            "categories": {"arte": 0.9, "tecnologia": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=26"
        },
        {
            "id": "m21",
            "name": "Miguel Ángel Rojas",
            "specialty": "Ingeniería Civil",
            "specialties": ["Ingeniería", "Matemáticas", "Construcción"],
            "can_help_with": ["Matemáticas", "Ciencias", "Resolución de problemas"],
            "categories": {"ciencias": 0.8, "tecnologia": 0.5, "emprendimiento": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=67"
        },
        {
            "id": "m22",
            "name": "Daniela Medina",
            "specialty": "Nutrición y Salud",
            "specialties": ["Nutrición", "Salud", "Bienestar"],
            "can_help_with": ["Ciencias", "Deportes", "Organización"],
            "categories": {"ciencias": 0.7, "deportes": 0.6, "comunicacion": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=45"
        },
        {
            "id": "m23",
            "name": "Sergio Guzmán",
            "specialty": "Animación 3D",
            "specialties": ["Animación", "3D", "Blender", "Arte Digital"],
            "can_help_with": ["Arte", "Tecnología", "Creatividad"],
            "categories": {"arte": 0.85, "tecnologia": 0.7},
            "avatar": "https://i.pravatar.cc/150?img=54"
        },
        {
            "id": "m24",
            "name": "Claudia Reyes",
            "specialty": "Biotecnología",
            "specialties": ["Biotecnología", "Biología", "Investigación"],
            "can_help_with": ["Ciencias", "Investigación", "Matemáticas"],
            "categories": {"ciencias": 0.95, "tecnologia": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=32"
        },
        {
            "id": "m25",
            "name": "Héctor Salazar",
            "specialty": "Finanzas Personales",
            "specialties": ["Finanzas", "Economía", "Emprendimiento"],
            "can_help_with": ["Emprendimiento", "Matemáticas", "Organización"],
            "categories": {"emprendimiento": 0.9, "ciencias": 0.4, "comunicacion": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=63"
        },
        {
            "id": "m26",
            "name": "Natalia Cruz",
            "specialty": "Teatro y Actuación",
            "specialties": ["Teatro", "Actuación", "Expresión Corporal"],
            "can_help_with": ["Arte", "Comunicación", "Creatividad"],
            "categories": {"arte": 0.9, "comunicacion": 0.8},
            "avatar": "https://i.pravatar.cc/150?img=27"
        },
        {
            "id": "m27",
            "name": "Óscar Peña",
            "specialty": "Data Science",
            "specialties": ["Data Science", "Python", "Estadística", "IA"],
            "can_help_with": ["Tecnología", "Matemáticas", "Programación"],
            "categories": {"tecnologia": 0.9, "ciencias": 0.8},
            "avatar": "https://i.pravatar.cc/150?img=58"
        },
        {
            "id": "m28",
            "name": "Verónica Ríos",
            "specialty": "Periodismo Digital",
            "specialties": ["Periodismo", "Escritura", "Comunicación"],
            "can_help_with": ["Comunicación", "Lectura", "Creatividad"],
            "categories": {"comunicacion": 0.9, "tecnologia": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=43"
        },
        {
            "id": "m29",
            "name": "Raúl Mendoza",
            "specialty": "Mecatrónica",
            "specialties": ["Mecatrónica", "Robótica", "Ingeniería"],
            "can_help_with": ["Tecnología", "Ciencias", "Matemáticas"],
            "categories": {"tecnologia": 0.85, "ciencias": 0.8},
            "avatar": "https://i.pravatar.cc/150?img=69"
        },
        {
            "id": "m30",
            "name": "Isabella Romero",
            "specialty": "Diseño de Moda",
            "specialties": ["Moda", "Diseño", "Arte Textil"],
            "can_help_with": ["Arte", "Creatividad", "Emprendimiento"],
            "categories": {"arte": 0.9, "emprendimiento": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=24"
        },
        {
            "id": "m31",
            "name": "Tomás Aguilar",
            "specialty": "Desarrollo Mobile",
            "specialties": ["Apps Móviles", "React Native", "Flutter"],
            "can_help_with": ["Tecnología", "Programación", "Diseño"],
            "categories": {"tecnologia": 0.9, "arte": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=61"
        },
        {
            "id": "m32",
            "name": "Adriana Fuentes",
            "specialty": "Ecología y Medio Ambiente",
            "specialties": ["Ecología", "Sostenibilidad", "Ciencias Ambientales"],
            "can_help_with": ["Ciencias", "Investigación", "Emprendimiento"],
            "categories": {"ciencias": 0.9, "emprendimiento": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=48"
        },
        {
            "id": "m33",
            "name": "Emilio Navarro",
            "specialty": "Ajedrez y Estrategia",
            "specialties": ["Ajedrez", "Estrategia", "Lógica"],
            "can_help_with": ["Resolución de problemas", "Matemáticas", "Concentración"],
            "categories": {"ciencias": 0.6, "deportes": 0.5, "comunicacion": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=57"
        },
        {
            "id": "m34",
            "name": "Lucía Montero",
            "specialty": "Ilustración Digital",
            "specialties": ["Ilustración", "Dibujo Digital", "Arte"],
            "can_help_with": ["Arte", "Creatividad", "Tecnología"],
            "categories": {"arte": 0.95, "tecnologia": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=36"
        },
        {
            "id": "m35",
            "name": "Gonzalo Prado",
            "specialty": "Blockchain y Criptomonedas",
            "specialties": ["Blockchain", "Criptomonedas", "Fintech"],
            "can_help_with": ["Tecnología", "Emprendimiento", "Matemáticas"],
            "categories": {"tecnologia": 0.9, "emprendimiento": 0.7, "ciencias": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=66"
        },
        {
            "id": "m36",
            "name": "Mariana Cortés",
            "specialty": "Yoga y Mindfulness",
            "specialties": ["Yoga", "Meditación", "Bienestar"],
            "can_help_with": ["Deportes", "Motivación", "Gestión del tiempo"],
            "categories": {"deportes": 0.8, "comunicacion": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=41"
        },
        {
            "id": "m37",
            "name": "Ignacio Bravo",
            "specialty": "Historia y Cultura",
            "specialties": ["Historia", "Cultura", "Investigación"],
            "can_help_with": ["Lectura", "Investigación", "Comunicación"],
            "categories": {"comunicacion": 0.7, "ciencias": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=64"
        },
        {
            "id": "m38",
            "name": "Camila Escobar",
            "specialty": "Recursos Humanos",
            "specialties": ["RRHH", "Liderazgo", "Gestión de Equipos"],
            "can_help_with": ["Liderazgo", "Comunicación", "Organización"],
            "categories": {"comunicacion": 0.85, "emprendimiento": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=28"
        },
        {
            "id": "m39",
            "name": "Sebastián Luna",
            "specialty": "Astronomía Amateur",
            "specialties": ["Astronomía", "Física", "Ciencias"],
            "can_help_with": ["Ciencias", "Matemáticas", "Investigación"],
            "categories": {"ciencias": 0.9, "tecnologia": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=71"
        },
        {
            "id": "m40",
            "name": "Fernanda Ibarra",
            "specialty": "Danza Contemporánea",
            "specialties": ["Danza", "Expresión Corporal", "Arte"],
            "can_help_with": ["Arte", "Deportes", "Creatividad"],
            "categories": {"arte": 0.85, "deportes": 0.7},
            "avatar": "https://i.pravatar.cc/150?img=49"
        },
        {
            "id": "m41",
            "name": "Mauricio Sandoval",
            "specialty": "Cloud Computing",
            "specialties": ["AWS", "Azure", "DevOps", "Cloud"],
            "can_help_with": ["Tecnología", "Programación", "Resolución de problemas"],
            "categories": {"tecnologia": 0.95, "ciencias": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=62"
        },
        {
            "id": "m42",
            "name": "Paola Guerrero",
            "specialty": "Terapia del Lenguaje",
            "specialties": ["Lenguaje", "Comunicación", "Educación"],
            "can_help_with": ["Comunicación", "Lectura", "Idiomas"],
            "categories": {"comunicacion": 0.9, "ciencias": 0.3},
            "avatar": "https://i.pravatar.cc/150?img=35"
        },
        {
            "id": "m43",
            "name": "Rodrigo Maldonado",
            "specialty": "Energías Renovables",
            "specialties": ["Energía Solar", "Sostenibilidad", "Ingeniería"],
            "can_help_with": ["Ciencias", "Tecnología", "Emprendimiento"],
            "categories": {"ciencias": 0.85, "tecnologia": 0.7, "emprendimiento": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=65"
        },
        {
            "id": "m44",
            "name": "Valentina Carrillo",
            "specialty": "Community Management",
            "specialties": ["Redes Sociales", "Marketing", "Comunicación"],
            "can_help_with": ["Comunicación", "Tecnología", "Emprendimiento"],
            "categories": {"comunicacion": 0.8, "tecnologia": 0.6, "emprendimiento": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=42"
        },
        {
            "id": "m45",
            "name": "Arturo Zamora",
            "specialty": "Carpintería y Diseño",
            "specialties": ["Carpintería", "Diseño de Muebles", "Artesanía"],
            "can_help_with": ["Arte", "Creatividad", "Emprendimiento"],
            "categories": {"arte": 0.8, "emprendimiento": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=53"
        },
        {
            "id": "m46",
            "name": "Beatriz Solís",
            "specialty": "Genética Molecular",
            "specialties": ["Genética", "Biología", "Investigación"],
            "can_help_with": ["Ciencias", "Investigación", "Matemáticas"],
            "categories": {"ciencias": 0.95, "tecnologia": 0.4},
            "avatar": "https://i.pravatar.cc/150?img=37"
        },
        {
            "id": "m47",
            "name": "Cristian Vidal",
            "specialty": "E-Sports y Gaming",
            "specialties": ["E-Sports", "Gaming", "Estrategia"],
            "can_help_with": ["Deportes", "Tecnología", "Trabajo en equipo"],
            "categories": {"deportes": 0.7, "tecnologia": 0.8},
            "avatar": "https://i.pravatar.cc/150?img=55"
        },
        {
            "id": "m48",
            "name": "Lorena Pacheco",
            "specialty": "Traducción e Interpretación",
            "specialties": ["Idiomas", "Traducción", "Comunicación"],
            "can_help_with": ["Idiomas", "Comunicación", "Lectura"],
            "categories": {"comunicacion": 0.9, "arte": 0.3},
            "avatar": "https://i.pravatar.cc/150?img=39"
        },
        {
            "id": "m49",
            "name": "Esteban Moreno",
            "specialty": "Impresión 3D",
            "specialties": ["Impresión 3D", "Diseño", "Tecnología"],
            "can_help_with": ["Tecnología", "Arte", "Creatividad"],
            "categories": {"tecnologia": 0.85, "arte": 0.6},
            "avatar": "https://i.pravatar.cc/150?img=72"
        },
        {
            "id": "m50",
            "name": "Jimena Salinas",
            "specialty": "Coaching Educativo",
            "specialties": ["Coaching", "Motivación", "Desarrollo Personal"],
            "can_help_with": ["Motivación", "Organización", "Liderazgo"],
            "categories": {"comunicacion": 0.85, "emprendimiento": 0.5},
            "avatar": "https://i.pravatar.cc/150?img=46"
        }
    
    ]