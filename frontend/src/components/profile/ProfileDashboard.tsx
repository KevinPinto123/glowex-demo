import { useState, useEffect } from 'react';
import { 
  User, Mail, Calendar, MessageCircle, BookOpen, 
  TrendingUp, Award, Target, BarChart3, Clock,
  Users, Video, CheckCircle, Star,
  Activity, Zap
} from 'lucide-react';
import { chatAPI } from '../../services/chatAPI';
import FODADashboard from '../FODADashboard';
import type { FODAProfile } from '../../types';

interface Props {
  user: any;
  profile: FODAProfile | null;
  onGoToFODA?: () => void;
}

export default function ProfileDashboard({ user, profile, onGoToFODA }: Props) {
  const [stats, setStats] = useState({
    mentoriasAgendadas: 0,
    chatsActivos: 0,
    recursosGuardados: 0,
    videosVistos: 0,
    comunidadesUnidas: 0,
    logrosDesbloqueados: 0
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
  }, [user]);

  const loadStats = async () => {
    try {
      // Cargar estadísticas desde diferentes fuentes
      const conversations = await chatAPI.getConversations();
      
      // Simular otras estadísticas (en producción vendrían del backend)
      setStats({
        mentoriasAgendadas: 3,
        chatsActivos: conversations.length,
        recursosGuardados: 12,
        videosVistos: 45,
        comunidadesUnidas: 5,
        logrosDesbloqueados: 8
      });

      // Actividad reciente simulada
      setRecentActivity([
        {
          id: '1',
          type: 'mentoring',
          title: 'Sesión de mentoría completada',
          description: 'Con Mónica - Orientación Vocacional',
          date: '2024-01-20',
          icon: Calendar,
          color: 'purple'
        },
        {
          id: '2',
          type: 'foda',
          title: 'Análisis FODA actualizado',
          description: 'Nuevas fortalezas identificadas',
          date: '2024-01-19',
          icon: Target,
          color: 'blue'
        },
        {
          id: '3',
          type: 'resource',
          title: 'Recurso guardado',
          description: 'Guía de Orientación Vocacional',
          date: '2024-01-18',
          icon: BookOpen,
          color: 'green'
        },
        {
          id: '4',
          type: 'match',
          title: 'Nuevo match encontrado',
          description: 'Dr. Carlos - 95% compatibilidad',
          date: '2024-01-17',
          icon: Users,
          color: 'pink'
        }
      ]);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const getActivityIcon = (icon: any) => {
    const Icon = icon;
    return <Icon className="w-5 h-5" />;
  };

  const getActivityColor = (color: string) => {
    const colors: Record<string, string> = {
      purple: 'bg-purple-100 text-purple-600',
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      pink: 'bg-pink-100 text-pink-600',
      yellow: 'bg-yellow-100 text-yellow-600'
    };
    return colors[color] || 'bg-gray-100 text-gray-600';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);
    
    if (days === 0) return 'Hoy';
    if (days === 1) return 'Ayer';
    if (days < 7) return `Hace ${days} días`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header del Perfil */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6">
          <div className="relative">
            <img
              src={user?.avatar || 'https://i.pravatar.cc/150'}
              alt={user?.full_name}
              className="w-32 h-32 rounded-full ring-4 ring-purple-200"
            />
            <div className="absolute -bottom-2 -right-2 bg-purple-500 text-white rounded-full p-3 shadow-lg">
              {user?.user_type === 'student' ? (
                <Award className="w-6 h-6" />
              ) : (
                <Users className="w-6 h-6" />
              )}
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-semibold text-primary">{user?.full_name}</h2>
              <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                user?.user_type === 'student' 
                  ? 'bg-purple-500 text-white' 
                  : 'bg-blue-500 text-white'
              }`}>
                {user?.user_type === 'student' ? 'Estudiante' : 'Mentor'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user?.email}</span>
              </div>
              {user?.bio && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user.bio}</span>
                </div>
              )}
            </div>
            {user?.foda_completed && (
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Perfil FODA completado</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Estadísticas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.mentoriasAgendadas}</h3>
          <p className="text-sm text-gray-600">Mentorías Agendadas</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
            <Activity className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.chatsActivos}</h3>
          <p className="text-sm text-gray-600">Chats Activos</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <Zap className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.recursosGuardados}</h3>
          <p className="text-sm text-gray-600">Recursos Guardados</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-pink-100 rounded-lg">
              <Video className="w-6 h-6 text-pink-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-pink-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.videosVistos}</h3>
          <p className="text-sm text-gray-600">Videos Vistos</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Users className="w-6 h-6 text-yellow-600" />
            </div>
            <Star className="w-5 h-5 text-yellow-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.comunidadesUnidas}</h3>
          <p className="text-sm text-gray-600">Comunidades Unidas</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-indigo-100 rounded-lg">
              <Award className="w-6 h-6 text-indigo-600" />
            </div>
            <CheckCircle className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.logrosDesbloqueados}</h3>
          <p className="text-sm text-gray-600">Logros Desbloqueados</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Actividad Reciente */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Activity className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-semibold text-primary">Actividad Reciente</h3>
              </div>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className={`p-2 rounded-lg ${getActivityColor(activity.color)}`}>
                    {getActivityIcon(activity.icon)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{activity.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {formatDate(activity.date)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progreso y Logros */}
        <div className="space-y-6">
          {/* Progreso del Perfil */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-primary">Progreso del Perfil</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Análisis FODA</span>
                  <span className="text-sm text-gray-600">
                    {user?.foda_completed ? '100%' : '0%'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      user?.foda_completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                    style={{ width: user?.foda_completed ? '100%' : '0%' }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Perfil Completo</span>
                  <span className="text-sm text-gray-600">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Red Social</span>
                  <span className="text-sm text-gray-600">50%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '50%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Logros Rápidos */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-5 h-5 text-yellow-600" />
              <h3 className="text-lg font-semibold text-primary">Logros Recientes</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Primera Mentoría', icon: Calendar, colorClass: 'bg-purple-100 text-purple-600' },
                { name: 'FODA Completado', icon: Target, colorClass: 'bg-blue-100 text-blue-600' },
                { name: '10 Recursos', icon: BookOpen, colorClass: 'bg-green-100 text-green-600' }
              ].map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className={`p-2 rounded-lg ${achievement.colorClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{achievement.name}</span>
                    <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard FODA */}
      {user?.foda_completed && profile && (
        <div className="card p-6">
          <FODADashboard 
            userId={user?.id || ''} 
            initialProfile={profile}
            onGoToFODA={onGoToFODA}
          />
        </div>
      )}

      {!user?.foda_completed && (
        <div className="card p-6 bg-purple-50 border-2 border-purple-200">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-purple-100 rounded-lg">
              <Target className="w-8 h-8 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Completa tu Análisis FODA
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Descubre tus fortalezas, debilidades, oportunidades y amenazas para encontrar los mejores mentores.
              </p>
              {onGoToFODA && (
                <button
                  onClick={onGoToFODA}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Target className="w-4 h-4" />
                  Comenzar Análisis FODA
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

