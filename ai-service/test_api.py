"""
Script de prueba para verificar el funcionamiento de la API
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    print("🔍 Testing health endpoint...")
    response = requests.get(f"{BASE_URL}/health")
    print(f"✅ Status: {response.status_code}")
    print(f"Response: {response.json()}\n")

def test_questions():
    """Test get questions endpoint"""
    print("🔍 Testing questions endpoint...")
    response = requests.get(f"{BASE_URL}/api/ai/foda/questions")
    questions = response.json()
    print(f"✅ Status: {response.status_code}")
    print(f"Total questions: {len(questions)}")
    print(f"First question: {questions[0]['question']}\n")

def test_foda_analysis():
    """Test FODA analysis endpoint"""
    print("🔍 Testing FODA analysis...")
    
    # Respuestas de ejemplo
    test_data = {
        "userId": "test-user-123",
        "answers": {
            "q1": ["Matemáticas", "Tecnología"],
            "q2": ["Liderazgo", "Resolución de problemas"],
            "q3": ["Lectura", "Idiomas"],
            "q4": ["Falta de motivación"],
            "q5": ["Programación", "Emprendimiento"],
            "q6": ["Profesional en tecnología"],
            "q7": ["Falta de recursos económicos"],
            "q8": ["Aprender nuevas habilidades"],
            "q9": ["3-5 horas/semana"],
            "q10": ["Virtual"]
        }
    }
    
    response = requests.post(
        f"{BASE_URL}/api/ai/foda/analyze",
        json=test_data
    )
    
    profile = response.json()
    print(f"✅ Status: {response.status_code}")
    print(f"User ID: {profile['userId']}")
    print(f"Fortalezas: {profile['fortalezas']}")
    print(f"Debilidades: {profile['debilidades']}")
    print(f"Categories: {profile['categories']}\n")
    
    return profile['userId']

def test_matching(user_id):
    """Test matching endpoint"""
    print("🔍 Testing matching recommendations...")
    
    response = requests.get(f"{BASE_URL}/api/ai/matching/{user_id}?limit=5")
    matches = response.json()
    
    print(f"✅ Status: {response.status_code}")
    print(f"Total matches: {len(matches)}")
    
    for i, match in enumerate(matches[:3], 1):
        print(f"\n{i}. {match['name']}")
        print(f"   Specialty: {match['specialty']}")
        print(f"   Score: {match['score']}")
        print(f"   Reason: {match['reason']}")

def test_search():
    """Test search endpoint"""
    print("\n🔍 Testing mentor search...")
    
    search_data = {
        "query": "programación"
    }
    
    response = requests.post(
        f"{BASE_URL}/api/ai/mentors/search",
        json=search_data
    )
    
    results = response.json()
    print(f"✅ Status: {response.status_code}")
    print(f"Results found: {len(results)}")
    
    for i, result in enumerate(results[:3], 1):
        print(f"\n{i}. {result['name']} - {result['specialty']}")
        print(f"   Score: {result['score']}")

if __name__ == "__main__":
    print("=" * 60)
    print("🚀 GLOWEX AI Service - Test Suite")
    print("=" * 60 + "\n")
    
    try:
        test_health()
        test_questions()
        user_id = test_foda_analysis()
        test_matching(user_id)
        test_search()
        
        print("\n" + "=" * 60)
        print("✅ All tests passed successfully!")
        print("=" * 60)
        
    except requests.exceptions.ConnectionError:
        print("❌ Error: Cannot connect to API")
        print("Make sure the AI service is running on http://localhost:8000")
    except Exception as e:
        print(f"❌ Error: {str(e)}")
