import { useState } from 'react';
import { 
  Users, MessageSquare, Calendar, TrendingUp, 
  Plus, Search, Filter, Video, BookOpen
} from 'lucide-react';

type CommunityType = 'group' | 'forum' | 'event' | 'network';

interface Community {
  id: string;
  name: string;
  type: CommunityType;
  description: string;
  members: number;
  image?: string;
  category: string;
  createdAt: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  type: 'webinar' | 'meetup' | 'workshop';
  attendees: number;
  image?: string;
}

export default function Communities() {
  const [activeTab, setActiveTab] = useState<'groups' | 'forums' | 'events' | 'networking'>('groups');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [communities, setCommunities] = useState<Community[]>([
    {
      id: '1',
      name: 'Programadores en Desarrollo',
      type: 'group',
      description: 'Comunidad para estudiantes de programación',
      members: 245,
      category: 'Programación',
      createdAt: '2024-01-10'
    },
    {
      id: '2',
      name: 'Orientación Vocacional',
      type: 'forum',
      description: 'Foro de discusión sobre carreras y orientación',
      members: 189,
      category: 'Educación',
      createdAt: '2024-01-08'
    },
    {
      id: '3',
      name: 'Emprendedores Jóvenes',
      type: 'network',
      description: 'Networking para estudiantes emprendedores',
      members: 156,
      category: 'Negocios',
      createdAt: '2024-01-05'
    }
  ]);

  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Webinar: Inteligencia Artificial para Principiantes',
      description: 'Aprende los conceptos básicos de IA',
      date: '2024-01-25',
      time: '18:00',
      type: 'webinar',
      attendees: 45
    },
    {
      id: '2',
      title: 'Meetup: Networking de Programadores',
      description: 'Conecta con otros desarrolladores',
      date: '2024-01-28',
      time: '19:00',
      type: 'meetup',
      attendees: 32
    },
    {
      id: '3',
      title: 'Workshop: Preparación para Entrevistas',
      description: 'Mejora tus habilidades para entrevistas de trabajo',
      date: '2024-02-01',
      time: '16:00',
      type: 'workshop',
      attendees: 28
    }
  ]);

  const filteredCommunities = communities.filter(community => {
    const matchesSearch = community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'webinar':
        return 'bg-blue-100 text-blue-600';
      case 'meetup':
        return 'bg-purple-100 text-purple-600';
      case 'workshop':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Users className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-semibold text-primary">Comunidades</h1>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Crear Comunidad
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar comunidades..."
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
          { id: 'groups', label: 'Grupos', icon: Users },
          { id: 'forums', label: 'Foros', icon: MessageSquare },
          { id: 'events', label: 'Eventos', icon: Calendar },
          { id: 'networking', label: 'Networking', icon: TrendingUp }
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

      {/* Content */}
      {activeTab === 'groups' || activeTab === 'forums' || activeTab === 'networking' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunities
            .filter(c => 
              (activeTab === 'groups' && c.type === 'group') ||
              (activeTab === 'forums' && c.type === 'forum') ||
              (activeTab === 'networking' && c.type === 'network')
            )
            .map(community => (
              <div key={community.id} className="card hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{community.name}</h3>
                      <p className="text-xs text-gray-500">{community.category}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{community.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {community.members} miembros
                    </span>
                    <button className="btn-primary text-sm">
                      Unirse
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="space-y-4">
          {events.map(event => (
            <div key={event.id} className="card hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${getEventTypeColor(event.type)}`}>
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900 mb-1">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                        {event.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(event.date).toLocaleDateString('es-ES', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Video className="w-4 h-4" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {event.attendees} asistentes
                      </span>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button className="btn-primary flex-1">
                        Inscribirse
                      </button>
                      <button className="btn-secondary">
                        Compartir
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

