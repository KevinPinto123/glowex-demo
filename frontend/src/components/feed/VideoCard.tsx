import { Heart, MessageCircle, Share2, Eye, Clock, GraduationCap, UserCheck, CheckCircle, Sparkles } from 'lucide-react';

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

interface Props {
  video: Video;
  onLike: () => void;
}

export default function VideoCard({ video, onLike }: Props) {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getQualityBadge = (score: number) => {
    if (score >= 0.9) return { text: 'Excelente', color: 'bg-green-500' };
    if (score >= 0.7) return { text: 'Muy Bueno', color: 'bg-blue-500' };
    if (score >= 0.5) return { text: 'Bueno', color: 'bg-yellow-500' };
    return { text: 'Regular', color: 'bg-gray-500' };
  };

  const quality = getQualityBadge(video.ai_score);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Thumbnail/Video Placeholder */}
      <div className="relative w-full max-w-md h-full bg-gray-800">
        {video.thumbnail_url ? (
          <img
            src={video.thumbnail_url}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-white text-center p-8">
              <GraduationCap className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-2xl font-semibold mb-2">{video.title}</h3>
              <p className="text-lg opacity-80">{video.description}</p>
            </div>
          </div>
        )}

        {/* Overlay con información */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Información del video */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          {/* Usuario */}
          <div className="flex items-center mb-3">
            <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-semibold">
              {video.user_name?.charAt(0) || 'M'}
            </div>
            <div className="ml-3">
              <p className="font-medium">{video.user_name || 'Mentor'}</p>
              <div className="flex items-center gap-1 text-xs opacity-80">
                {video.user_type === 'mentor' ? (
                  <>
                    <UserCheck className="w-3 h-3" />
                    <span>Mentor</span>
                  </>
                ) : (
                  <>
                    <GraduationCap className="w-3 h-3" />
                    <span>Estudiante</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Título y descripción */}
          <h3 className="text-xl font-semibold mb-2">{video.title}</h3>
          <p className="text-sm opacity-90 mb-3 line-clamp-2">{video.description}</p>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-purple-500/80 backdrop-blur-sm rounded-full text-xs font-medium">
              {video.category}
            </span>
            <span className={`px-3 py-1 ${quality.color}/80 backdrop-blur-sm rounded-full text-xs font-medium flex items-center gap-1`}>
              <Sparkles className="w-3 h-3" />
              {quality.text}
            </span>
            <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDuration(video.duration)}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{video.views.toLocaleString()} vistas</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span>{video.likes.toLocaleString()} likes</span>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-4">
          <button
            onClick={onLike}
            className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex flex-col items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <Heart className="w-6 h-6 mb-1" />
            <span className="text-xs">{video.likes}</span>
          </button>

          <button className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex flex-col items-center justify-center text-white hover:bg-white/30 transition-colors">
            <MessageCircle className="w-6 h-6" />
          </button>

          <button className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex flex-col items-center justify-center text-white hover:bg-white/30 transition-colors">
            <Share2 className="w-6 h-6" />
          </button>
        </div>

        {/* Badge de calidad educativa */}
        {video.is_educational && (
          <div className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-medium flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            Contenido Educativo
          </div>
        )}
      </div>
    </div>
  );
}
