import { useState } from 'react';
import { 
  BookOpen, Download, Bookmark, PlayCircle, Share2, 
  FileText, Video, Search, Filter, Plus
} from 'lucide-react';

type ResourceType = 'pdf' | 'video' | 'playlist' | 'shared';

interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  description: string;
  author?: string;
  thumbnail?: string;
  downloadUrl?: string;
  videoId?: string;
  createdAt: string;
}

export default function ResourceLibrary() {
  const [activeTab, setActiveTab] = useState<'all' | 'pdfs' | 'bookmarks' | 'playlists' | 'shared'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [resources] = useState<Resource[]>([
    {
      id: '1',
      title: 'Guía de Orientación Vocacional',
      type: 'pdf',
      description: 'Guía completa para elegir tu carrera profesional',
      author: 'Dr. María González',
      downloadUrl: '/resources/guia-orientacion.pdf',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      title: 'Video: Introducción a la Programación',
      type: 'video',
      description: 'Conceptos básicos de programación para principiantes',
      author: 'Prof. Carlos Rodríguez',
      videoId: 'video-123',
      thumbnail: 'https://i.pravatar.cc/300?u=video-123',
      createdAt: '2024-01-20'
    },
    {
      id: '3',
      title: 'Mi Lista de Videos Favoritos',
      type: 'playlist',
      description: 'Videos guardados sobre desarrollo personal',
      createdAt: '2024-01-18'
    }
  ]);

  const filteredResources = resources.filter(resource => {
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'pdfs' && resource.type === 'pdf') ||
      (activeTab === 'bookmarks' && resource.type === 'video') ||
      (activeTab === 'playlists' && resource.type === 'playlist') ||
      (activeTab === 'shared' && resource.type === 'shared');
    
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesTab && matchesSearch;
  });

  const getResourceIcon = (type: ResourceType) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-5 h-5" />;
      case 'video':
        return <Video className="w-5 h-5" />;
      case 'playlist':
        return <PlayCircle className="w-5 h-5" />;
      case 'shared':
        return <Share2 className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-semibold text-primary">Biblioteca de Recursos</h1>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Agregar Recurso
        </button>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar recursos..."
            className="input-modern pl-10 w-full"
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Filtros
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        {[
          { id: 'all', label: 'Todos', icon: BookOpen },
          { id: 'pdfs', label: 'PDFs y Guías', icon: FileText },
          { id: 'bookmarks', label: 'Videos Favoritos', icon: Bookmark },
          { id: 'playlists', label: 'Listas de Reproducción', icon: PlayCircle },
          { id: 'shared', label: 'Compartidos', icon: Share2 }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 flex items-center gap-2 font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 text-lg">No se encontraron recursos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(resource => (
            <div key={resource.id} className="card hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    resource.type === 'pdf' ? 'bg-red-100 text-red-600' :
                    resource.type === 'video' ? 'bg-blue-100 text-blue-600' :
                    resource.type === 'playlist' ? 'bg-purple-100 text-purple-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {getResourceIcon(resource.type)}
                  </div>
                  {resource.type === 'video' && (
                    <button className="text-gray-400 hover:text-purple-600">
                      <Bookmark className="w-5 h-5" />
                    </button>
                  )}
                </div>
                
                <h3 className="font-semibold text-lg mb-2 text-gray-900">{resource.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                
                {resource.author && (
                  <p className="text-xs text-gray-500 mb-4">Por {resource.author}</p>
                )}
                
                <div className="flex gap-2">
                  {resource.type === 'pdf' && resource.downloadUrl && (
                    <button className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm">
                      <Download className="w-4 h-4" />
                      Descargar
                    </button>
                  )}
                  {resource.type === 'video' && (
                    <button className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm">
                      <PlayCircle className="w-4 h-4" />
                      Ver Video
                    </button>
                  )}
                  {resource.type === 'playlist' && (
                    <button className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm">
                      <PlayCircle className="w-4 h-4" />
                      Abrir Lista
                    </button>
                  )}
                  <button className="btn-secondary p-2">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

