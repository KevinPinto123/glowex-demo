import { useState, useEffect } from 'react';
import api from '../../services/authAPI';
import VideoCard from './VideoCard';
import { Video, ChevronUp, ChevronDown, Loader2 } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: number;
  url: string;
  thumbnail_url?: string;
  views: number;
  likes: number;
  is_educational: boolean;
  ai_score: number;
  user_name?: string;
  user_avatar?: string;
  user_type?: string;
}

export default function TikTokFeed() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const response = await api.get('/api/feed/videos?limit=20');
      setVideos(response.data.data);
    } catch (error) {
      console.error('Error loading videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = (direction: 'up' | 'down') => {
    if (direction === 'down' && currentIndex < videos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (direction === 'up' && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleLike = async (videoId: string) => {
    try {
      await api.post(`/api/feed/video/${videoId}/like`);
      // Actualizar likes localmente
      setVideos(videos.map(v => 
        v.id === videoId ? { ...v, likes: v.likes + 1 } : v
      ));
    } catch (error) {
      console.error('Error liking video:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-white text-center">
          <Loader2 className="w-8 h-8 mx-auto mb-3 animate-spin" />
          <p className="text-lg">Cargando videos...</p>
        </div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-white text-center">
          <Video className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <p className="text-xl">No hay videos disponibles</p>
        </div>
      </div>
    );
  }

  const currentVideo = videos[currentIndex];

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Video Actual */}
      <VideoCard
        video={currentVideo}
        onLike={() => handleLike(currentVideo.id)}
      />

      {/* Controles de Navegación */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-20">
        {currentIndex > 0 && (
          <button
            onClick={() => handleScroll('up')}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
        )}
        {currentIndex < videos.length - 1 && (
          <button
            onClick={() => handleScroll('down')}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Indicador de Posición */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1 z-20">
        {videos.slice(0, 5).map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentIndex ? 'bg-white' : 'bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Contador */}
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm z-20">
        {currentIndex + 1} / {videos.length}
      </div>
    </div>
  );
}
