import type { MentorMatch } from '../types';
import { UserCheck, TrendingUp } from 'lucide-react';

interface Props {
  match: MentorMatch;
  onConnect?: (mentorId: string) => void;
}

export default function MentorCard({ match, onConnect }: Props) {
  const getScoreColor = (score: number) => {
    if (score >= 0.7) return 'text-green-600 bg-green-100';
    if (score >= 0.5) return 'text-blue-600 bg-blue-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 0.7) return 'Excelente Match';
    if (score >= 0.5) return 'Buen Match';
    return 'Match Potencial';
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      {/* Header with Avatar */}
      <div className="bg-blue-600 p-6">
        <div className="flex items-center">
          <img
            src={match.avatar}
            alt={match.name}
            className="w-16 h-16 rounded-full border-2 border-white"
          />
          <div className="ml-4 text-white">
            <h3 className="font-semibold text-lg">{match.name}</h3>
            <p className="text-sm opacity-90">{match.specialty}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Match Score */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Compatibilidad</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(match.score)}`}>
              {Math.round(match.score * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full transition-all"
              style={{ width: `${match.score * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3 text-gray-400" />
            <p className="text-xs text-gray-500">{getScoreLabel(match.score)}</p>
          </div>
        </div>

        {/* Reason */}
        <div className="mb-4">
          <p className="text-sm text-gray-700 leading-relaxed">{match.reason}</p>
        </div>

        {/* Action Button */}
        <button 
          className="btn-secondary w-full flex items-center justify-center gap-2"
          onClick={() => {
            if (onConnect) {
              onConnect(match.mentorId);
            }
          }}
        >
          <UserCheck className="w-4 h-4" />
          Conectar
        </button>
      </div>
    </div>
  );
}
