import { useState, useEffect } from 'react';
import { fodaAPI } from '../services/api';
import MentorCard from './MentorCard';
import MentorProfile from './MentorProfile';
import type { MentorMatch } from '../types';
import { Search, Target, Loader2, Lock } from 'lucide-react';

interface Props {
  userId: string;
  onOpenUnlock?: () => void;
  onStartChat?: (mentorId: string, mentorInfo?: { name: string; avatar?: string }) => void;
  onScheduleMentoring?: (mentorId: string) => void;
}

export default function MatchingRecommendations({ userId, onOpenUnlock, onStartChat, onScheduleMentoring }: Props) {
  const [matches, setMatches] = useState<MentorMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<{ id: string; match: MentorMatch } | null>(null);

  useEffect(() => {
    loadMatches();
  }, [userId]);

  const loadMatches = async () => {
    try {
      const data = await fodaAPI.getMatching(userId, 5);
      setMatches(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading matches:', error);
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadMatches();
      return;
    }

    try {
      setLoading(true);
      const results = await fodaAPI.searchMentors(searchQuery);
      setMatches(results);
      setLoading(false);
    } catch (error) {
      console.error('Error searching mentors:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-8 h-8 mx-auto mb-3 animate-spin text-blue-500" />
          <p className="text-gray-600">Buscando mentores perfectos para ti...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <Target className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-semibold text-primary">Mentores Recomendados</h1>
        </div>
        {onOpenUnlock && (
          <button
            onClick={onOpenUnlock}
            className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-xl font-medium hover:bg-pink-600 transition-colors"
          >
            <Lock className="w-5 h-5" />
            Desbloquear
          </button>
        )}
      </div>
      <p className="text-gray-600 mb-8">
        Basado en tu perfil FODA, estos mentores pueden ayudarte a alcanzar tus metas
      </p>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Buscar mentores por especialidad..."
            className="input-modern flex-1"
          />
          <button
            onClick={handleSearch}
            className="btn-secondary flex items-center gap-2"
          >
            <Search className="w-5 h-5" />
            Buscar
          </button>
        </div>
      </div>

      {/* Matches Grid */}
      {matches.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No se encontraron mentores</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => (
            <MentorCard 
              key={match.mentorId} 
              match={match}
              onConnect={(mentorId) => setSelectedMentor({ id: mentorId, match })}
            />
          ))}
        </div>
      )}

      {/* Mentor Profile Modal */}
      {selectedMentor && (
        <MentorProfile
          mentorId={selectedMentor.id}
          mentorMatch={selectedMentor.match}
          onClose={() => setSelectedMentor(null)}
          onStartChat={(mentorId, mentorInfo) => {
            if (onStartChat) {
              onStartChat(mentorId, mentorInfo);
            }
            setSelectedMentor(null);
          }}
          onScheduleMentoring={(mentorId) => {
            if (onScheduleMentoring) {
              onScheduleMentoring(mentorId);
            }
            setSelectedMentor(null);
          }}
        />
      )}
    </div>
  );
}
