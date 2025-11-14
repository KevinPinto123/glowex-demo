import { useState, useEffect } from 'react';
import { fodaAPI } from '../services/api';
import MentorCard from './MentorCard';
import type { MentorMatch } from '../types';

interface Props {
  userId: string;
}

export default function MatchingRecommendations({ userId }: Props) {
  const [matches, setMatches] = useState<MentorMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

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
        <div className="text-xl">Buscando mentores perfectos para ti...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Mentores Recomendados</h1>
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
            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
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
            <MentorCard key={match.mentorId} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
