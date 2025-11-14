import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import type { FODAProfile } from '../types';

interface Props {
  profile: FODAProfile;
  onContinue: () => void;
}

export default function FODAResults({ profile, onContinue }: Props) {
  const chartData = Object.entries(profile.categories).map(([key, value]) => ({
    category: key.charAt(0).toUpperCase() + key.slice(1),
    value: value * 100,
  }));

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Tu Perfil FODA</h1>

      {/* Radar Chart */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Análisis de Categorías</h2>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={chartData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="category" />
            <Radar
              name="Perfil"
              dataKey="value"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* FODA Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Fortalezas */}
        <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
          <h3 className="text-xl font-bold text-green-800 mb-4">💪 Fortalezas</h3>
          <ul className="space-y-2">
            {profile.fortalezas.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Debilidades */}
        <div className="bg-red-50 rounded-lg p-6 border-2 border-red-200">
          <h3 className="text-xl font-bold text-red-800 mb-4">🎯 Áreas de Mejora</h3>
          <ul className="space-y-2">
            {profile.debilidades.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Oportunidades */}
        <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-4">🚀 Oportunidades</h3>
          <ul className="space-y-2">
            {profile.oportunidades.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-blue-600 mr-2">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Amenazas */}
        <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-200">
          <h3 className="text-xl font-bold text-yellow-800 mb-4">⚠️ Desafíos</h3>
          <ul className="space-y-2">
            {profile.amenazas.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-yellow-600 mr-2">!</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Ver Mentores Recomendados
        </button>
      </div>
    </div>
  );
}
