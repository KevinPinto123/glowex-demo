import { useState, useEffect } from 'react';
import api from '../../services/authAPI';
import { Lock, Instagram, Linkedin, CheckCircle, AlertTriangle, Sparkles } from 'lucide-react';

interface VerificationStatus {
  instagram: { verified: boolean; profile_url: string };
  linkedin: { verified: boolean; profile_url: string };
  all_verified: boolean;
  unlocked_features: string[];
}

export default function SocialVerification() {
  const [status, setStatus] = useState<VerificationStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [featuredMentor, setFeaturedMentor] = useState<any>(null);

  useEffect(() => {
    loadStatus();
    loadFeaturedMentor();
  }, []);

  const loadStatus = async () => {
    try {
      const response = await api.get('/api/social/status');
      setStatus(response.data.data);
    } catch (error) {
      console.error('Error loading status:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFeaturedMentor = async () => {
    try {
      const response = await api.get('/api/social/featured-mentor');
      setFeaturedMentor(response.data.data);
    } catch (error) {
      console.error('Error loading mentor:', error);
    }
  };

  const handleConfirmFollow = async (platform: string) => {
    try {
      await api.post('/api/social/confirm', { platform });
      loadStatus(); // Recargar estado
    } catch (error) {
      console.error('Error confirming follow:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
        <p className="mt-4 text-gray-700 font-bold">Cargando...</p>
      </div>
    );
  }

  if (!status || !featuredMentor) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="card-vibrant mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Lock className="w-6 h-6 text-white" />
          <h2 className="text-2xl font-semibold text-white">Desbloquea Contenido Exclusivo</h2>
        </div>
        <p className="text-base text-white/90">
          Sigue a nuestro mentor destacado en redes sociales y accede a funcionalidades premium
        </p>
      </div>

      {/* Mentor Destacado */}
      <div className="card mb-6">
        <div className="flex items-center">
          <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl font-semibold ring-2 ring-purple-300">
            KP
          </div>
          <div className="ml-5">
            <h3 className="text-2xl font-semibold text-primary">{featuredMentor.name}</h3>
            <p className="text-gray-600 mt-1">Mentor Destacado de GLOWEX</p>
          </div>
        </div>
      </div>

      {/* Verificaciones */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Instagram */}
        <div className={`card ${status.instagram.verified ? 'border-pink-300' : ''}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center text-white">
                <Instagram className="w-6 h-6" />
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-lg text-primary">Instagram</h3>
                <p className="text-sm text-gray-600">@kevinpinto04104</p>
              </div>
            </div>
            {status.instagram.verified && (
              <CheckCircle className="w-8 h-8 text-pink-500" />
            )}
          </div>

          {!status.instagram.verified ? (
            <>
              <a
                href={status.instagram.profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-pink-500 text-white rounded-xl font-medium text-center mb-2 hover:bg-pink-600 transition-colors"
              >
                Seguir en Instagram
              </a>
              <button
                onClick={() => handleConfirmFollow('instagram')}
                className="w-full py-2 border-2 border-pink-500 text-pink-600 rounded-xl font-medium hover:bg-pink-50 transition-colors"
              >
                Ya seguí la cuenta
              </button>
            </>
          ) : (
            <div className="bg-pink-50 border-2 border-pink-300 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-5 h-5 text-pink-500" />
                <p className="text-pink-700 font-semibold">Verificado</p>
              </div>
              <p className="text-sm text-pink-600">
                Desbloqueaste: Videos exclusivos
              </p>
            </div>
          )}
        </div>

        {/* LinkedIn */}
        <div className={`card ${status.linkedin.verified ? 'border-blue-300' : ''}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-400 rounded-xl flex items-center justify-center text-white">
                <Linkedin className="w-6 h-6" />
              </div>
              <div className="ml-3">
                <h3 className="font-semibold text-lg text-secondary">LinkedIn</h3>
                <p className="text-sm text-gray-600">Kevin Eduardo Pinto</p>
              </div>
            </div>
            {status.linkedin.verified && (
              <CheckCircle className="w-8 h-8 text-blue-400" />
            )}
          </div>

          {!status.linkedin.verified ? (
            <>
              <a
                href={status.linkedin.profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-blue-400 text-white rounded-xl font-medium text-center mb-2 hover:bg-blue-500 transition-colors"
              >
                Conectar en LinkedIn
              </a>
              <button
                onClick={() => handleConfirmFollow('linkedin')}
                className="w-full py-2 border-2 border-blue-400 text-blue-500 rounded-xl font-medium hover:bg-blue-50 transition-colors"
              >
                Ya me conecté
              </button>
            </>
          ) : (
            <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-5 h-5 text-blue-500" />
                <p className="text-blue-700 font-semibold">Verificado</p>
              </div>
              <p className="text-sm text-blue-600">
                Desbloqueaste: Mentorías 1:1
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Funcionalidades Desbloqueadas */}
      {status.unlocked_features.length > 0 && (
        <div className="card bg-purple-50 border-purple-200">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <h3 className="text-xl font-semibold text-purple-700">
              Funcionalidades Desbloqueadas
            </h3>
          </div>
          <ul className="space-y-2">
            {status.unlocked_features.map((feature, index) => (
              <li key={index} className="flex items-center text-gray-700 font-medium p-2 bg-white rounded-lg border border-purple-200">
                <CheckCircle className="w-5 h-5 text-purple-500 mr-2" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Progreso */}
      {!status.all_verified && (
        <div className="mt-4 card bg-pink-50 border-pink-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-pink-500" />
            <p className="text-pink-700 font-medium">
              Completa ambas verificaciones para desbloquear todas las funcionalidades
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
