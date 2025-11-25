import { useState, useEffect } from 'react';
import { chatAPI } from '../services/chatAPI';
import { authAPI } from '../services/authAPI';
import api from '../services/authAPI';
import { 
  X, MessageCircle, Calendar, GraduationCap, 
  MapPin, Briefcase, Award, Loader2,
  CheckCircle, Star
} from 'lucide-react';

interface Props {
  mentorId: string;
  mentorMatch?: {
    name: string;
    specialty: string;
    score: number;
    reason: string;
    avatar: string;
  };
  onClose: () => void;
  onStartChat?: (mentorId: string, mentorInfo?: { name: string; avatar?: string }) => void;
  onScheduleMentoring?: (mentorId: string) => void;
}

interface MentorInfo {
  id: string;
  full_name: string;
  email: string;
  user_type: string;
  avatar?: string;
  bio?: string;
  specialty?: string;
  experience?: string;
  location?: string;
  rating?: number;
  students_count?: number;
}

export default function MentorProfile({ mentorId, mentorMatch, onClose, onStartChat, onScheduleMentoring }: Props) {
  const [mentorInfo, setMentorInfo] = useState<MentorInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [startingChat, setStartingChat] = useState(false);
  
  // Usar mentorInfo si está cargado, sino usar mentorMatch
  const currentMentorInfo = mentorInfo || (mentorMatch ? {
    id: mentorId,
    full_name: mentorMatch.name,
    avatar: mentorMatch.avatar,
  } : null);

  useEffect(() => {
    loadMentorInfo();
  }, [mentorId]);

  const loadMentorInfo = async () => {
    try {
      setLoading(true);
      // Intentar obtener información del backend
      try {
        const response = await api.get(`/api/auth/user/${mentorId}`);
        if (response.data.success) {
          setMentorInfo({
            ...response.data.data,
            specialty: mentorMatch?.specialty,
          });
        }
      } catch (error) {
        console.error('Error loading mentor info:', error);
        // Usar información del match si no se puede cargar del backend
        if (mentorMatch) {
          setMentorInfo({
            id: mentorId,
            full_name: mentorMatch.name,
            email: '',
            user_type: 'mentor',
            avatar: mentorMatch.avatar,
            specialty: mentorMatch.specialty,
          });
        }
      }
    } catch (error) {
      console.error('Error loading mentor:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = async () => {
    if (startingChat) return;
    
    setStartingChat(true);
    try {
      // Si hay callback, usarlo (esto navegará al chat y abrirá la conversación)
      if (onStartChat) {
        // Pasar información del mentor para que el chat sepa con quién está hablando
        const mentorInfoToPass = currentMentorInfo ? {
          name: currentMentorInfo.full_name || mentorMatch?.name || 'Mentor',
          avatar: currentMentorInfo.avatar || mentorMatch?.avatar
        } : mentorMatch ? {
          name: mentorMatch.name,
          avatar: mentorMatch.avatar
        } : undefined;
        
        onStartChat(mentorId, mentorInfoToPass);
      }
      onClose(); // Cerrar el modal
    } catch (error) {
      console.error('Error starting chat:', error);
    } finally {
      setStartingChat(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
          </div>
        </div>
      </div>
    );
  }

  const mentor = mentorInfo || (mentorMatch ? {
    id: mentorId,
    full_name: mentorMatch.name,
    email: '',
    user_type: 'mentor',
    avatar: mentorMatch.avatar,
    specialty: mentorMatch.specialty,
  } : null);

  if (!mentor) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-semibold text-primary">Perfil del Mentor</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">
            <div className="relative">
              <img
                src={mentor.avatar || 'https://i.pravatar.cc/150'}
                alt={mentor.full_name}
                className="w-32 h-32 rounded-full ring-4 ring-purple-200"
              />
              {mentorMatch && (
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-2">
                  <CheckCircle className="w-5 h-5" />
                </div>
              )}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-semibold text-primary mb-2">{mentor.full_name}</h3>
              {mentor.specialty && (
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  <Briefcase className="w-5 h-5 text-purple-500" />
                  <span className="text-lg text-gray-700 font-medium">{mentor.specialty}</span>
                </div>
              )}
              {mentorMatch && (
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                    {Math.round(mentorMatch.score * 100)}% Compatible
                  </div>
                </div>
              )}
              {mentor.rating && (
                <div className="flex items-center justify-center md:justify-start gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-gray-700 font-medium">{mentor.rating.toFixed(1)}</span>
                  {mentor.students_count && (
                    <span className="text-gray-500 text-sm ml-2">
                      ({mentor.students_count} estudiantes)
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          {mentor.bio && (
            <div className="mb-6">
              <h4 className="font-semibold text-lg text-primary mb-2">Sobre mí</h4>
              <p className="text-gray-700 leading-relaxed">{mentor.bio}</p>
            </div>
          )}

          {/* Match Reason */}
          {mentorMatch && (
            <div className="mb-6 p-4 bg-purple-50 rounded-xl border border-purple-200">
              <h4 className="font-semibold text-lg text-primary mb-2 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-500" />
                Por qué somos compatibles
              </h4>
              <p className="text-gray-700 leading-relaxed">{mentorMatch.reason}</p>
            </div>
          )}

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {mentor.experience && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Award className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-xs text-gray-500">Experiencia</p>
                  <p className="font-medium text-gray-900">{mentor.experience}</p>
                </div>
              </div>
            )}
            {mentor.location && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <MapPin className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-xs text-gray-500">Ubicación</p>
                  <p className="font-medium text-gray-900">{mentor.location}</p>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleStartChat}
              disabled={startingChat}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {startingChat ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Iniciando...
                </>
              ) : (
                <>
                  <MessageCircle className="w-5 h-5" />
                  Iniciar Chat
                </>
              )}
            </button>
            <button
              onClick={() => {
                // Si hay callback, usarlo para pasar el mentorId
                if (onScheduleMentoring) {
                  onScheduleMentoring(mentorId);
                }
                onClose(); // Cerrar el modal
              }}
              className="btn-secondary flex-1 flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Agendar Mentoría
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

