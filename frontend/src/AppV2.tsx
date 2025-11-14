import { useState, useEffect } from 'react';
import { authAPI } from './services/authAPI';

// Auth Components
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';

// FODA Components (existentes)
import FODAQuestionnaire from './components/FODAQuestionnaire';
import FODAResults from './components/FODAResults';
import MatchingRecommendations from './components/MatchingRecommendations';

// New Components
import SocialVerification from './components/social/SocialVerification';
import TikTokFeed from './components/feed/TikTokFeed';
import MentoringScheduler from './components/mentoring/MentoringScheduler';

import type { FODAProfile } from './types';

type AuthStep = 'login' | 'register';
type AppStep = 'auth' | 'foda' | 'foda-results' | 'dashboard';
type DashboardTab = 'feed' | 'social' | 'mentoring' | 'matches' | 'profile';

function AppV2() {
  const [authStep, setAuthStep] = useState<AuthStep>('login');
  const [appStep, setAppStep] = useState<AppStep>('auth');
  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('feed');
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<FODAProfile | null>(null);

  useEffect(() => {
    // Verificar si hay sesión activa
    if (authAPI.isAuthenticated()) {
      const storedUser = authAPI.getStoredUser();
      setUser(storedUser);
      
      // Si el usuario ya completó FODA, ir al dashboard
      if (storedUser?.foda_completed) {
        setAppStep('dashboard');
      } else {
        setAppStep('foda');
      }
    }
  }, []);

  const handleAuthSuccess = () => {
    const storedUser = authAPI.getStoredUser();
    setUser(storedUser);
    
    // Si es nuevo usuario, ir a FODA
    if (!storedUser?.foda_completed) {
      setAppStep('foda');
    } else {
      setAppStep('dashboard');
    }
  };

  const handleFODAComplete = (newProfile: FODAProfile) => {
    setProfile(newProfile);
    setAppStep('foda-results');
    
    // Actualizar usuario para marcar FODA como completado
    authAPI.updateProfile({ foda_completed: true });
  };

  const handleFODAResultsContinue = () => {
    setAppStep('dashboard');
  };

  const handleLogout = async () => {
    await authAPI.logout();
    setUser(null);
    setProfile(null);
    setAppStep('auth');
    setAuthStep('login');
  };

  // Renderizar Auth
  if (appStep === 'auth') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        {authStep === 'login' ? (
          <LoginForm
            onSuccess={handleAuthSuccess}
            onSwitchToRegister={() => setAuthStep('register')}
          />
        ) : (
          <RegisterForm
            onSuccess={handleAuthSuccess}
            onSwitchToLogin={() => setAuthStep('login')}
          />
        )}
      </div>
    );
  }

  // Renderizar FODA
  if (appStep === 'foda') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">GLOWEX</h1>
              <p className="text-sm text-gray-600">Análisis FODA</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-gray-800"
            >
              Cerrar Sesión
            </button>
          </div>
        </header>
        <main className="py-8">
          <FODAQuestionnaire
            userId={user?.id || ''}
            onComplete={handleFODAComplete}
          />
        </main>
      </div>
    );
  }

  // Renderizar Resultados FODA
  if (appStep === 'foda-results' && profile) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <h1 className="text-2xl font-bold text-blue-600">GLOWEX</h1>
            <p className="text-sm text-gray-600">Tus Resultados</p>
          </div>
        </header>
        <main className="py-8">
          <FODAResults
            profile={profile}
            onContinue={handleFODAResultsContinue}
          />
        </main>
      </div>
    );
  }

  // Renderizar Dashboard Principal
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">GLOWEX</h1>
              <p className="text-sm text-gray-600">
                Hola, {user?.full_name} 👋
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8 overflow-x-auto">
            <button
              onClick={() => setDashboardTab('feed')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                dashboardTab === 'feed'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              📹 Feed
            </button>
            <button
              onClick={() => setDashboardTab('social')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                dashboardTab === 'social'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              🔓 Desbloquear
            </button>
            <button
              onClick={() => setDashboardTab('mentoring')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                dashboardTab === 'mentoring'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              📅 Mentorías
            </button>
            <button
              onClick={() => setDashboardTab('matches')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                dashboardTab === 'matches'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              🎯 Mentores
            </button>
            <button
              onClick={() => setDashboardTab('profile')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                dashboardTab === 'profile'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              👤 Perfil
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {dashboardTab === 'feed' && <TikTokFeed />}
        {dashboardTab === 'social' && <SocialVerification />}
        {dashboardTab === 'mentoring' && <MentoringScheduler />}
        {dashboardTab === 'matches' && (
          <div className="py-8">
            <MatchingRecommendations userId={user?.id || ''} />
          </div>
        )}
        {dashboardTab === 'profile' && (
          <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center mb-6">
                <img
                  src={user?.avatar || 'https://i.pravatar.cc/150'}
                  alt={user?.full_name}
                  className="w-24 h-24 rounded-full"
                />
                <div className="ml-6">
                  <h2 className="text-2xl font-bold">{user?.full_name}</h2>
                  <p className="text-gray-600">{user?.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {user?.user_type === 'student' ? '🎓 Estudiante' : '👨‍🏫 Mentor'}
                  </span>
                </div>
              </div>
              
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Estado de Perfil</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Análisis FODA</span>
                    <span className={user?.foda_completed ? 'text-green-600' : 'text-gray-400'}>
                      {user?.foda_completed ? '✓ Completado' : '○ Pendiente'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AppV2;
