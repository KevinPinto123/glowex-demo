import { useState, useEffect } from 'react';
import api from '../../services/authAPI';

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
    return <div className="text-center py-8">Cargando...</div>;
  }

  if (!status || !featuredMentor) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8 mb-6">
        <h2 className="text-3xl font-bold mb-2">🔓 Desbloquea Contenido Exclusivo</h2>
        <p className="text-lg opacity-90">
          Sigue a nuestro mentor destacado en redes sociales y accede a funcionalidades premium
        </p>
      </div>

      {/* Mentor Destacado */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            KP
          </div>
          <div className="ml-4">
            <h3 className="text-2xl font-bold">{featuredMentor.name}</h3>
            <p className="text-gray-600">Mentor Destacado de GLOWEX</p>
          </div>
        </div>
      </div>

      {/* Verificaciones */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Instagram */}
        <div className={`bg-white rounded-lg shadow-lg p-6 border-2 ${
          status.instagram.verified ? 'border-green-500' : 'border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-xl">
                📷
              </div>
              <div className="ml-3">
                <h3 className="font-bold text-lg">Instagram</h3>
                <p className="text-sm text-gray-600">@kevinpinto04104</p>
              </div>
            </div>
            {status.instagram.verified && (
              <div className="text-green-500 text-2xl">✓</div>
            )}
          </div>

          {!status.instagram.verified ? (
            <>
              <a
                href={status.instagram.profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold text-center mb-3 hover:opacity-90 transition-opacity"
              >
                Seguir en Instagram
              </a>
              <button
                onClick={() => handleConfirmFollow('instagram')}
                className="w-full py-2 border-2 border-purple-500 text-purple-500 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              >
                Ya seguí la cuenta
              </button>
            </>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-green-700 font-medium">✓ Verificado</p>
              <p className="text-sm text-green-600 mt-1">
                Desbloqueaste: Videos exclusivos
              </p>
            </div>
          )}
        </div>

        {/* LinkedIn */}
        <div className={`bg-white rounded-lg shadow-lg p-6 border-2 ${
          status.linkedin.verified ? 'border-green-500' : 'border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl">
                💼
              </div>
              <div className="ml-3">
                <h3 className="font-bold text-lg">LinkedIn</h3>
                <p className="text-sm text-gray-600">Kevin Eduardo Pinto</p>
              </div>
            </div>
            {status.linkedin.verified && (
              <div className="text-green-500 text-2xl">✓</div>
            )}
          </div>

          {!status.linkedin.verified ? (
            <>
              <a
                href={status.linkedin.profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-blue-600 text-white rounded-lg font-semibold text-center mb-3 hover:bg-blue-700 transition-colors"
              >
                Conectar en LinkedIn
              </a>
              <button
                onClick={() => handleConfirmFollow('linkedin')}
                className="w-full py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Ya me conecté
              </button>
            </>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-green-700 font-medium">✓ Verificado</p>
              <p className="text-sm text-green-600 mt-1">
                Desbloqueaste: Mentorías 1:1
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Funcionalidades Desbloqueadas */}
      {status.unlocked_features.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border-2 border-green-200">
          <h3 className="text-xl font-bold mb-4 text-green-800">
            🎉 Funcionalidades Desbloqueadas
          </h3>
          <ul className="space-y-2">
            {status.unlocked_features.map((feature, index) => (
              <li key={index} className="flex items-center text-green-700">
                <span className="text-green-500 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Progreso */}
      {!status.all_verified && (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 font-medium">
            ⚠️ Completa ambas verificaciones para desbloquear todas las funcionalidades
          </p>
        </div>
      )}
    </div>
  );
}
