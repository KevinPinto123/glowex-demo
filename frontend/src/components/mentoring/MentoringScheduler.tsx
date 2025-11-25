import { useState, useEffect } from 'react';
import api from '../../services/authAPI';
import { Calendar, User, Users, Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface Availability {
  mentor_id: string;
  mentor_name: string;
  available_slots: string[];
  session_types: string[];
  topics: string[];
}

interface Props {
  mentorId?: string;
}

export default function MentoringScheduler({ mentorId }: Props) {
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
  }, [mentorId]);

  const loadAvailability = async () => {
    try {
      setLoading(true);
      setError('');
      // Si hay un mentorId específico, cargar su disponibilidad
      // Si no, cargar la del mentor destacado (Kevin)
      const mentorToLoad = mentorId || 'mentor-kevin';
      console.log('Loading availability for mentor:', mentorToLoad);
      const response = await api.get(`/api/mentoring/availability/${mentorToLoad}`);
      console.log('Availability response:', response.data);
      
      if (response.data.success && response.data.data) {
        setAvailability(response.data.data);
        if (response.data.data.topics && response.data.data.topics.length > 0) {
          setTopic(response.data.data.topics[0]);
        }
      } else {
        setError('No se pudo cargar la disponibilidad del mentor');
      }
    } catch (error: any) {
      console.error('Error loading availability:', error);
      setError(error.response?.data?.detail || 'No se pudo cargar la disponibilidad del mentor');
      // Intentar cargar disponibilidad por defecto
      setAvailability({
        mentor_id: mentorId || 'mentor-kevin',
        mentor_name: 'Mentor',
        available_slots: [],
        session_types: ['individual', 'grupal'],
        topics: ['Orientación Vocacional', 'Programación', 'Preparación Universitaria']
      });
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
      // Usar el mentorId específico si está disponible, sino el destacado
      const mentorToSchedule = mentorId || availability?.mentor_id || 'mentor-kevin';
      await api.post('/api/mentoring/schedule', {
        mentor_id: mentorToSchedule,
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
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-8 h-8 mx-auto mb-3 animate-spin text-blue-500" />
          <p className="text-gray-600">Cargando disponibilidad...</p>
        </div>
      </div>
    );
  }

  if (!availability || !availability.available_slots || availability.available_slots.length === 0) {
    return (
      <div className="text-center py-8">
        <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
        <p className="text-gray-600">No hay disponibilidad</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="card bg-blue-500 text-white mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-6 h-6" />
          <h2 className="text-2xl font-semibold">Agenda tu Mentoría</h2>
        </div>
        <p className="text-base opacity-90">
          Reserva una sesión con {availability.mentor_name}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border-2 border-red-300 text-red-700 rounded-xl flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 border-2 border-green-300 text-green-700 rounded-xl flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span>Sesión agendada exitosamente! Recibirás un email de confirmación.</span>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
        {/* Tipo de Sesión */}
        <div>
          <label className="block text-sm font-medium mb-3">Tipo de Sesión</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setSessionType('individual')}
              className={`p-4 border-2 rounded-xl transition-all ${
                sessionType === 'individual'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <User className={`w-8 h-8 mx-auto mb-2 ${
                sessionType === 'individual' ? 'text-blue-600' : 'text-gray-400'
              }`} />
              <div className="font-medium">Individual</div>
              <div className="text-xs text-gray-600 mt-1">Mentoría 1:1 personalizada</div>
            </button>

            <button
              onClick={() => setSessionType('grupal')}
              className={`p-4 border-2 rounded-xl transition-all ${
                sessionType === 'grupal'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <Users className={`w-8 h-8 mx-auto mb-2 ${
                sessionType === 'grupal' ? 'text-blue-600' : 'text-gray-400'
              }`} />
              <div className="font-medium">Grupal</div>
              <div className="text-xs text-gray-600 mt-1">Sesión con otros estudiantes</div>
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
                className={`p-4 border-2 rounded-xl text-left transition-all flex items-center gap-3 ${
                  selectedSlot === slot
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Clock className={`w-5 h-5 ${
                  selectedSlot === slot ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <div>
                  <div className="font-medium">{formatDateTime(slot)}</div>
                  <div className="text-xs text-gray-600 mt-1">60 minutos</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Botón de Agendar */}
        <button
          onClick={handleSchedule}
          disabled={!selectedSlot || scheduling}
          className="btn-secondary w-full flex items-center justify-center gap-2"
        >
          {scheduling ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Agendando...
            </>
          ) : (
            <>
              <Calendar className="w-5 h-5" />
              Agendar Sesión
            </>
          )}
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
