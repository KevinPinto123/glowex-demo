import { useState } from 'react';
import { authAPI, RegisterData } from '../../services/authAPI';
import { AlertCircle, UserPlus, GraduationCap, UserCheck } from 'lucide-react';

interface Props {
  onSuccess: () => void;
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSuccess, onSwitchToLogin }: Props) {
  const [formData, setFormData] = useState<RegisterData>({
    email: '',
    password: '',
    full_name: '',
    user_type: 'student',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authAPI.register(formData);
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-semibold text-secondary mb-2">
          Únete a GLOWEX
        </h2>
        <p className="text-gray-600">Comienza tu viaje educativo</p>
      </div>

      {error && (
        <div className="mb-5 p-4 bg-red-50 border-2 border-red-300 text-red-700 rounded-xl">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 mr-2" />
            <span className="font-medium">{error}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Nombre Completo</label>
          <input
            type="text"
            required
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            className="input-modern"
            placeholder="Tu nombre completo"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-modern"
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Contraseña</label>
          <input
            type="password"
            required
            minLength={6}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-modern"
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-3 text-gray-700">Tipo de Usuario</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, user_type: 'student' })}
              className={`p-4 border-2 rounded-xl transition-all ${
                formData.user_type === 'student'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-300 hover:border-purple-300 bg-white hover:bg-purple-50/50'
              }`}
            >
              <GraduationCap className={`w-8 h-8 mx-auto mb-2 ${
                formData.user_type === 'student' ? 'text-purple-600' : 'text-gray-400'
              }`} />
              <div className="font-medium text-gray-700">Estudiante</div>
              <div className="text-xs text-gray-500 mt-1">Busco mentoría</div>
            </button>

            <button
              type="button"
              onClick={() => setFormData({ ...formData, user_type: 'mentor' })}
              className={`p-4 border-2 rounded-xl transition-all ${
                formData.user_type === 'mentor'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-300 bg-white hover:bg-blue-50/50'
              }`}
            >
              <UserCheck className={`w-8 h-8 mx-auto mb-2 ${
                formData.user_type === 'mentor' ? 'text-blue-600' : 'text-gray-400'
              }`} />
              <div className="font-medium text-gray-700">Mentor</div>
              <div className="text-xs text-gray-500 mt-1">Quiero ayudar</div>
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-secondary w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Registrando...
            </>
          ) : (
            <>
              <UserPlus className="w-4 h-4" />
              Crear Cuenta
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          ¿Ya tienes cuenta?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-purple-600 hover:text-purple-700 font-medium hover:underline transition-colors"
          >
            Inicia Sesión
          </button>
        </p>
      </div>
    </div>
  );
}
