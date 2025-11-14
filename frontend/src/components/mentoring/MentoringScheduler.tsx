import { useState, useEffect } from 'react';
import api from '../../services/authAPI';

interface Availability {
  mentor_id: string;
  mentor_name: string;
  available_slots: string[];
  session_types: string[];
  topics: string[];
}

export default function MentoringScheduler() {
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [sessionType, setSessionType] = useState('individual');
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(true);
  const [scheduling, setScheduling] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadAvailability();
  }, []);

  const loadAvailability = async () => {
    try {
      // Cargar disponibilidad del mentor destacado (Kevin)
      const response = await api.get('/api/mentoring/availability/mentor-kevin');
      setAvailability(response.data.data);
      if (response.data.data.topics.length > 0) {
        setTopic(response.data.data.topics[0]);
      }
    } catch (error) {
      console.error('Error loading availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSchedule = async () => {
    if (!selectedSlot || !topic) {
      setError('Por favor selecciona un horario y tema');
      return;
    }

    setError('');
    setScheduling(true);

    try {
      await api.post('/api/mentoring/schedule', {
        mentor_id: 'mentor-kevin',
        datetime_slot: selectedSlot,
        session_type: sessionType,
        topic: topic,
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        loadAvailability(); // Recargar disponibilidad
      }, 3000);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al agendar sesión');
    } finally {
      setScheduling(false);
    }
  };

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return <div className="text-center py-8">Cargando disponibilidad...</div>;
  }

  if (!availability) {
    return <div className="text-center py-8">No hay disponibilidad</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-6">
        <h2 className="text-3xl font-bold mb-2">📅 Agenda tu Mentoría</h2>
        <p className="text-lg opacity-90">
          Reserva una sesión con {availability.mentor_name}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          ✓ Sesión agendada exitosamente! Recibirás un email de confirmación.
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
        {/* Tipo de Sesión */}
        <div>
          <label className="block text-sm font-medium mb-3">Tipo de Sesión</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setSessionType('individual')}
              className={`p-4 border-2 rounded-lg transition-all ${
                sessionType === 'individual'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="text-3xl mb-2">👤</div>
              <div className="font-semibold">Individual</div>
              <div className="text-xs text-gray-600">Mentoría 1:1 personalizada</div>
            </button>

            <button
              onClick={() => setSessionType('grupal')}
              className={`p-4 border-2 rounded-lg transition-all ${
                sessionType === 'grupal'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="text-3xl mb-2">👥</div>
              <div className="font-semibold">Grupal</div>
              <div className="text-xs text-gray-600">Sesión con otros estudiantes</div>
            </button>
          </div>
        </div>

        {/* Tema */}
        <div>
          <label className="block text-sm font-medium mb-2">Tema de la Mentoría</label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {availability.topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Horarios Disponibles */}
        <div>
          <label className="block text-sm font-medium mb-3">
            Horarios Disponibles ({availability.available_slots.length} slots)
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
            {availability.available_slots.map((slot) => (
              <button
                key={slot}
                onClick={() => setSelectedSlot(slot)}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  selectedSlot === slot
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-medium">{formatDateTime(slot)}</div>
                <div className="text-xs text-gray-600 mt-1">60 minutos</div>
              </button>
            ))}
          </div>
        </div>

        {/* Botón de Agendar */}
        <button
          onClick={handleSchedule}
          disabled={!selectedSlot || scheduling}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {scheduling ? 'Agendando...' : 'Agendar Sesión'}
        </button>
      </div>

      {/* Mis Sesiones */}
      <div className="mt-6 text-center">
        <a
          href="#my-sessions"
          className="text-blue-600 hover:underline font-medium"
        >
          Ver mis sesiones agendadas →
        </a>
      </div>
    </div>
  );
}
