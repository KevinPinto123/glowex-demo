import { useState, useEffect } from 'react';
import { fodaAPI } from '../services/api';
import type { FODAProfile } from '../types';
import { 
  TrendingUp, TrendingDown, Target, AlertTriangle, 
  BarChart3, PieChart, CheckCircle, XCircle,
  ArrowUp, ArrowDown, Sparkles, Loader2
} from 'lucide-react';

interface Props {
  userId: string;
  initialProfile?: FODAProfile | null;
  onGoToFODA?: () => void;
}

export default function FODADashboard({ userId, initialProfile, onGoToFODA }: Props) {
  const [profile, setProfile] = useState<FODAProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [userId, initialProfile]);

  const loadProfile = async () => {
    setLoading(true);
    
    console.log('=== FODA Dashboard Load Profile ===');
    console.log('UserId:', userId);
    console.log('Initial Profile:', initialProfile);
    
    try {
      // 1. Primero intentar usar el perfil inicial si está disponible
      if (initialProfile) {
        console.log('✓ Using initial profile from state');
        console.log('Initial profile userId:', initialProfile.userId, 'Current userId:', userId);
        if (initialProfile.userId === userId) {
          setProfile(initialProfile);
          setLoading(false);
          return;
        } else {
          console.warn('⚠ Initial profile userId mismatch');
        }
      }

      // 2. Intentar cargar desde localStorage
      console.log('Checking localStorage...');
      try {
        const savedProfileStr = localStorage.getItem('foda_profile');
        console.log('localStorage foda_profile:', savedProfileStr ? 'Found' : 'Not found');
        
        if (savedProfileStr) {
          const savedProfile: FODAProfile = JSON.parse(savedProfileStr);
          console.log('✓ Found saved profile in localStorage');
          console.log('Saved profile userId:', savedProfile.userId);
          console.log('Current userId:', userId);
          console.log('Match?', savedProfile.userId === userId);
          
          // Si el userId coincide, usar el perfil
          if (savedProfile.userId === userId) {
            console.log('✓ Using FODA profile from localStorage - userId matches');
            setProfile(savedProfile);
            setLoading(false);
            return;
          } else {
            console.warn('⚠ Saved profile userId mismatch');
            console.warn('Current userId:', userId);
            console.warn('Saved userId:', savedProfile.userId);
            // Intentar usar el perfil de todos modos si no hay otro disponible
            console.log('⚠ Using saved profile despite userId mismatch (may be from previous session)');
            setProfile(savedProfile);
            setLoading(false);
            return;
          }
        } else {
          console.log('✗ No FODA profile found in localStorage');
        }
      } catch (error) {
        console.error('✗ Error reading from localStorage:', error);
      }

      // 3. Como último recurso, intentar cargar del backend
      if (userId) {
        console.log('Attempting to load from backend...');
        try {
          const data = await fodaAPI.getProfile(userId);
          console.log('✓ FODA profile loaded from backend:', data);
          // Guardar en localStorage para futuras cargas
          localStorage.setItem('foda_profile', JSON.stringify(data));
          setProfile(data);
        } catch (error: any) {
          console.warn('✗ Could not load profile from backend:', error.response?.status || error.message);
          console.warn('This is normal if the server was restarted. The profile should be in localStorage.');
          // No establecer profile como null, dejar que se muestre el mensaje de error
          setProfile(null);
        }
      } else {
        console.error('✗ No userId provided');
        setProfile(null);
      }
    } catch (error: any) {
      console.error('✗ Unexpected error loading FODA profile:', error);
      setProfile(null);
    } finally {
      setLoading(false);
      console.log('=== End Load Profile ===');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600 mb-2 font-semibold text-lg">No se encontró perfil FODA</p>
        <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
          Para ver tu dashboard de análisis FODA, necesitas completar el cuestionario primero. 
          El perfil se guardará automáticamente después de completarlo.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {onGoToFODA ? (
            <button
              onClick={onGoToFODA}
              className="px-6 py-3 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition-colors"
            >
              Completar Cuestionario FODA
            </button>
          ) : (
            <button
              onClick={() => {
                // Si no hay callback, recargar la página
                window.location.reload();
              }}
              className="px-6 py-3 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition-colors"
            >
              Ir al Cuestionario FODA
            </button>
          )}
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
          >
            Recargar Página
          </button>
        </div>
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl max-w-md mx-auto">
          <p className="text-xs text-yellow-700">
            <strong>Nota:</strong> Si ya completaste el cuestionario, es posible que el perfil no se haya guardado. 
            Por favor, complétalo nuevamente para asegurar que se guarde correctamente.
          </p>
        </div>
      </div>
    );
  }

  // Calcular estadísticas
  const totalItems = profile.fortalezas.length + profile.debilidades.length + 
                     profile.oportunidades.length + profile.amenazas.length;
  
  const fortalezasCount = profile.fortalezas.length;
  const debilidadesCount = profile.debilidades.length;
  const oportunidadesCount = profile.oportunidades.length;
  const amenazasCount = profile.amenazas.length;

  // Contar frecuencia de items
  const countItems = (items: string[]) => {
    const counts: Record<string, number> = {};
    items.forEach(item => {
      counts[item] = (counts[item] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  };

  const topFortalezas = countItems(profile.fortalezas);
  const topDebilidades = countItems(profile.debilidades);
  const topOportunidades = countItems(profile.oportunidades);
  const topAmenazas = countItems(profile.amenazas);

  // Preparar datos para gráfico de categorías
  const categoryData = Object.entries(profile.categories)
    .map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: Math.round(value * 100),
      percentage: value * 100
    }))
    .sort((a, b) => b.value - a.value);

  // Calcular porcentajes
  const fortalezasPercent = totalItems > 0 ? Math.round((fortalezasCount / totalItems) * 100) : 0;
  const debilidadesPercent = totalItems > 0 ? Math.round((debilidadesCount / totalItems) * 100) : 0;
  const oportunidadesPercent = totalItems > 0 ? Math.round((oportunidadesCount / totalItems) * 100) : 0;
  const amenazasPercent = totalItems > 0 ? Math.round((amenazasCount / totalItems) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-primary">Dashboard FODA</h2>
          <p className="text-gray-600 mt-1">Análisis detallado de tu perfil</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-xl border border-purple-200">
          <Sparkles className="w-5 h-5 text-purple-500" />
          <span className="font-medium text-purple-700">{totalItems} respuestas analizadas</span>
        </div>
      </div>

      {/* Estadísticas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-green-50 border-green-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-700">Fortalezas</span>
            </div>
            <span className="text-2xl font-bold text-green-600">{fortalezasCount}</span>
          </div>
          <div className="w-full bg-green-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${fortalezasPercent}%` }}
            />
          </div>
          <p className="text-xs text-green-600 mt-1">{fortalezasPercent}% del total</p>
        </div>

        <div className="card bg-red-50 border-red-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-red-600" />
              <span className="font-semibold text-red-700">Debilidades</span>
            </div>
            <span className="text-2xl font-bold text-red-600">{debilidadesCount}</span>
          </div>
          <div className="w-full bg-red-200 rounded-full h-2">
            <div 
              className="bg-red-500 h-2 rounded-full transition-all"
              style={{ width: `${debilidadesPercent}%` }}
            />
          </div>
          <p className="text-xs text-red-600 mt-1">{debilidadesPercent}% del total</p>
        </div>

        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-blue-700">Oportunidades</span>
            </div>
            <span className="text-2xl font-bold text-blue-600">{oportunidadesCount}</span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${oportunidadesPercent}%` }}
            />
          </div>
          <p className="text-xs text-blue-600 mt-1">{oportunidadesPercent}% del total</p>
        </div>

        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span className="font-semibold text-yellow-700">Amenazas</span>
            </div>
            <span className="text-2xl font-bold text-yellow-600">{amenazasCount}</span>
          </div>
          <div className="w-full bg-yellow-200 rounded-full h-2">
            <div 
              className="bg-yellow-500 h-2 rounded-full transition-all"
              style={{ width: `${amenazasPercent}%` }}
            />
          </div>
          <p className="text-xs text-yellow-600 mt-1">{amenazasPercent}% del total</p>
        </div>
      </div>

      {/* Top Items por Categoría */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Fortalezas */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <h3 className="text-lg font-semibold text-primary">Top Fortalezas</h3>
          </div>
          {topFortalezas.length > 0 ? (
            <div className="space-y-3">
              {topFortalezas.map(([item, count], idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{count}x</span>
                    <ArrowUp className="w-4 h-4 text-green-500" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No hay datos disponibles</p>
          )}
        </div>

        {/* Top Debilidades */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-red-500" />
            <h3 className="text-lg font-semibold text-primary">Top Áreas de Mejora</h3>
          </div>
          {topDebilidades.length > 0 ? (
            <div className="space-y-3">
              {topDebilidades.map(([item, count], idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{count}x</span>
                    <ArrowDown className="w-4 h-4 text-red-500" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No hay datos disponibles</p>
          )}
        </div>

        {/* Top Oportunidades */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-semibold text-primary">Top Oportunidades</h3>
          </div>
          {topOportunidades.length > 0 ? (
            <div className="space-y-3">
              {topOportunidades.map(([item, count], idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{count}x</span>
                    <Sparkles className="w-4 h-4 text-blue-500" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No hay datos disponibles</p>
          )}
        </div>

        {/* Top Amenazas */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-primary">Top Desafíos</h3>
          </div>
          {topAmenazas.length > 0 ? (
            <div className="space-y-3">
              {topAmenazas.map(([item, count], idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{count}x</span>
                    <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No hay datos disponibles</p>
          )}
        </div>
      </div>

      {/* Categorías de Interés */}
      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-purple-500" />
          <h3 className="text-lg font-semibold text-primary">Categorías de Interés</h3>
        </div>
        <div className="space-y-4">
          {categoryData.map((category, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-700">{category.name}</span>
                <span className="text-sm font-semibold text-purple-600">{category.value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-purple-500 h-3 rounded-full transition-all"
                  style={{ width: `${category.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resumen de Balance */}
      <div className="card bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="w-5 h-5 text-purple-500" />
          <h3 className="text-lg font-semibold text-primary">Balance General</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-white rounded-xl border border-purple-200">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {Math.round((fortalezasCount / (fortalezasCount + debilidadesCount || 1)) * 100)}%
            </div>
            <p className="text-sm text-gray-600">Ratio Fortalezas/Debilidades</p>
          </div>
          <div className="text-center p-4 bg-white rounded-xl border border-purple-200">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {Math.round((oportunidadesCount / (oportunidadesCount + amenazasCount || 1)) * 100)}%
            </div>
            <p className="text-sm text-gray-600">Ratio Oportunidades/Amenazas</p>
          </div>
        </div>
      </div>
    </div>
  );
}

