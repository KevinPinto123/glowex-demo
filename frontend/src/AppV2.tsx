import { useState, useEffect } from 'react';
import { authAPI } from './services/authAPI';
import { Video, Lock, Calendar, Target, User, X, MessageCircle, BookOpen, Users, Bell } from 'lucide-react';

// Auth Components
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';

// FODA Components (existentes)
import FODAQuestionnaire from './components/FODAQuestionnaire';
import FODAResults from './components/FODAResults';
import MatchingRecommendations from './components/MatchingRecommendations';
// Chat Component
import Chat from './components/chat/Chat';
// Library Component
import ResourceLibrary from './components/library/ResourceLibrary';
// Communities Component
import Communities from './components/communities/Communities';
// Notifications Component
import NotificationCenter from './components/notifications/NotificationCenter';
// Profile Dashboard Component
import ProfileDashboard from './components/profile/ProfileDashboard';

// New Components
import SocialVerification from './components/social/SocialVerification';
import TikTokFeed from './components/feed/TikTokFeed';
import MentoringScheduler from './components/mentoring/MentoringScheduler';

import type { FODAProfile } from './types';

type AuthStep = 'login' | 'register';
type AppStep = 'auth' | 'foda' | 'foda-results' | 'dashboard';
type DashboardTab = 'feed' | 'mentoring' | 'matches' | 'profile' | 'chat' | 'library' | 'communities' | 'notifications';

function AppV2() {
  const [authStep, setAuthStep] = useState<AuthStep>('login');
  const [appStep, setAppStep] = useState<AppStep>('auth');
  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('matches');
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<FODAProfile | null>(null);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [selectedMentorForChat, setSelectedMentorForChat] = useState<string | null>(null);
  const [selectedMentorForMentoring, setSelectedMentorForMentoring] = useState<string | null>(null);
  const [selectedMentorInfo, setSelectedMentorInfo] = useState<{ id: string; name: string; avatar?: string } | null>(null);

  useEffect(() => {
    // Verificar si hay sesión activa
    if (authAPI.isAuthenticated()) {
      const storedUser = authAPI.getStoredUser();
      setUser(storedUser);
      
      // Cargar perfil FODA desde localStorage si existe
      try {
        const savedProfile = localStorage.getItem('foda_profile');
        if (savedProfile) {
          const parsedProfile = JSON.parse(savedProfile);
          // Verificar que el perfil pertenece al usuario actual
          if (parsedProfile.userId === storedUser?.id) {
            setProfile(parsedProfile);
          }
        }
      } catch (error) {
        console.error('Error loading FODA profile from localStorage:', error);
      }
      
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
    console.log('=== FODA Complete ===');
    console.log('Profile received:', newProfile);
    console.log('Profile userId:', newProfile.userId);
    console.log('Current user id:', user?.id);
    
    setProfile(newProfile);
    setAppStep('foda-results');
    
    // Guardar perfil en localStorage
    try {
      console.log('Saving FODA profile to localStorage...');
      localStorage.setItem('foda_profile', JSON.stringify(newProfile));
      console.log('✓ FODA profile saved successfully to localStorage');
      
      // Verificar que se guardó correctamente
      const saved = localStorage.getItem('foda_profile');
      if (saved) {
        console.log('✓ Verified: Profile is in localStorage');
      } else {
        console.error('✗ Error: Profile was not saved to localStorage');
      }
    } catch (error) {
      console.error('✗ Error saving FODA profile to localStorage:', error);
    }
    
    // Actualizar usuario para marcar FODA como completado
    authAPI.updateProfile({ foda_completed: true }).then(() => {
      const storedUser = authAPI.getStoredUser();
      if (storedUser) {
        setUser(storedUser);
        console.log('✓ User updated, foda_completed:', storedUser.foda_completed);
      }
    });
    console.log('=== End FODA Complete ===');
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
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
        <div className="w-full max-w-md">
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
      </div>
    );
  }

  // Renderizar FODA
  if (appStep === 'foda') {
    return (
      <div className="min-h-screen bg-purple-50">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-semibold text-primary">GLOWEX</h1>
              <p className="text-sm text-gray-600 mt-1">Análisis FODA Personalizado</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-sm text-white bg-pink-500 font-medium px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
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
      <div className="min-h-screen bg-purple-50">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <h1 className="text-3xl font-semibold text-primary">GLOWEX</h1>
            <p className="text-sm text-gray-600 mt-1">Tus Resultados del Análisis</p>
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
    <div className="min-h-screen bg-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-semibold text-primary">GLOWEX</h1>
              <p className="text-sm text-gray-600 mt-1">
                Hola, <span className="text-purple-600 font-medium">{user?.full_name}</span>
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDashboardTab('notifications')}
                className="relative p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-white bg-pink-500 font-medium rounded-lg hover:bg-pink-600 transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200 sticky top-[73px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-2 overflow-x-auto">
            <button
              onClick={() => setDashboardTab('feed')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'feed'
                  ? 'nav-tab-active-purple'
                  : 'nav-tab-inactive'
              }`}
            >
              <Video className="w-5 h-5" />
              Feed
            </button>
            <button
              onClick={() => setDashboardTab('mentoring')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'mentoring'
                  ? 'nav-tab-active-blue'
                  : 'nav-tab-inactive hover:text-blue-600 hover:bg-blue-50/50 hover:border-blue-300'
              }`}
            >
              <Calendar className="w-5 h-5" />
              Mentorías
            </button>
            <button
              onClick={() => setDashboardTab('matches')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'matches'
                  ? 'nav-tab-active-pink'
                  : 'nav-tab-inactive hover:text-pink-600 hover:bg-pink-50/50 hover:border-pink-300'
              }`}
            >
              <Target className="w-5 h-5" />
              Mentores
            </button>
            <button
              onClick={() => setDashboardTab('chat')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'chat'
                  ? 'nav-tab-active-pink'
                  : 'nav-tab-inactive hover:text-pink-600 hover:bg-pink-50/50 hover:border-pink-300'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              Chat
            </button>
            <button
              onClick={() => setDashboardTab('library')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'library'
                  ? 'nav-tab-active-purple'
                  : 'nav-tab-inactive hover:text-purple-600 hover:bg-purple-50/50 hover:border-purple-300'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              Biblioteca
            </button>
            <button
              onClick={() => setDashboardTab('communities')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'communities'
                  ? 'nav-tab-active-blue'
                  : 'nav-tab-inactive hover:text-blue-600 hover:bg-blue-50/50 hover:border-blue-300'
              }`}
            >
              <Users className="w-5 h-5" />
              Comunidades
            </button>
            <button
              onClick={() => setDashboardTab('profile')}
              className={`nav-tab flex items-center gap-2 ${
                dashboardTab === 'profile'
                  ? 'nav-tab-active-purple'
                  : 'nav-tab-inactive'
              }`}
            >
              <User className="w-5 h-5" />
              Perfil
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {dashboardTab === 'feed' && <TikTokFeed />}
        {dashboardTab === 'mentoring' && (
          <MentoringScheduler mentorId={selectedMentorForMentoring || undefined} />
        )}
        {dashboardTab === 'matches' && (
          <div className="py-8">
            <MatchingRecommendations 
              userId={user?.id || ''} 
              onOpenUnlock={() => setShowUnlockModal(true)}
              onStartChat={(mentorId, mentorInfo) => {
                setSelectedMentorForChat(mentorId);
                setSelectedMentorInfo(mentorInfo ? { id: mentorId, ...mentorInfo } : null);
                setDashboardTab('chat');
              }}
              onScheduleMentoring={(mentorId) => {
                setSelectedMentorForMentoring(mentorId);
                setDashboardTab('mentoring');
              }}
            />
          </div>
        )}
        {dashboardTab === 'chat' && (
          <div className="py-8">
            <Chat 
              initialMentorId={selectedMentorForChat || undefined}
              initialMentorInfo={selectedMentorInfo || undefined}
            />
          </div>
        )}
        {dashboardTab === 'library' && (
          <div className="py-8">
            <ResourceLibrary />
          </div>
        )}
        {dashboardTab === 'communities' && (
          <div className="py-8">
            <Communities />
          </div>
        )}
        {dashboardTab === 'notifications' && (
          <div className="py-8">
            <NotificationCenter />
          </div>
        )}
        {dashboardTab === 'profile' && (
          <div className="py-8">
            <ProfileDashboard
              user={user}
              profile={profile}
              onGoToFODA={() => {
                setAppStep('foda');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}
      </main>

      {/* Modal de Desbloquear */}
      {showUnlockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header del Modal */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <Lock className="w-6 h-6 text-pink-500" />
                <h2 className="text-2xl font-semibold text-primary">Desbloquear Contenido</h2>
              </div>
              <button
                onClick={() => setShowUnlockModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            {/* Contenido del Modal */}
            <div className="p-6">
              <SocialVerification />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppV2;
