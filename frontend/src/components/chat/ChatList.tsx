import { useState, useEffect } from 'react';
import { chatAPI, type Conversation } from '../../services/chatAPI';
import { authAPI } from '../../services/authAPI';
import { MessageCircle, Loader2, Search } from 'lucide-react';

interface Props {
  onSelectConversation: (conversation: Conversation) => void;
  onGetUserInfo?: (userId: string) => Promise<{ name: string; avatar?: string }>;
}

export default function ChatList({ onSelectConversation, onGetUserInfo }: Props) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [userInfoCache, setUserInfoCache] = useState<Record<string, { name: string; avatar?: string }>>({});

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setLoading(true);
      const data = await chatAPI.getConversations();
      setConversations(data);
      
      // Cargar información de usuarios
      if (onGetUserInfo) {
        const infoPromises = data.map(async (conv) => {
          if (!userInfoCache[conv.other_user_id]) {
            const info = await onGetUserInfo(conv.other_user_id);
            return { userId: conv.other_user_id, info };
          }
          return null;
        });
        
        const results = await Promise.all(infoPromises);
        const newCache = { ...userInfoCache };
        results.forEach((result) => {
          if (result) {
            newCache[result.userId] = result.info;
          }
        });
        setUserInfoCache(newCache);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (dateString: string | null) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return 'Ahora';
    if (minutes < 60) return `Hace ${minutes}m`;
    if (minutes < 1440) return `Hace ${Math.floor(minutes / 60)}h`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  const filteredConversations = conversations.filter((conv) => {
    if (!searchQuery) return true;
    const userInfo = userInfoCache[conv.other_user_id];
    const name = userInfo?.name || 'Usuario';
    return name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <h2 className="text-xl font-semibold text-primary mb-3">Mensajes</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar conversaciones..."
            className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <MessageCircle className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium">No hay conversaciones</p>
            <p className="text-sm text-gray-400 mt-2">
              {searchQuery ? 'No se encontraron conversaciones' : 'Inicia una conversación desde la sección de mentores'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredConversations.map((conversation) => {
              const userInfo = userInfoCache[conversation.other_user_id] || {
                name: 'Usuario',
                avatar: 'https://i.pravatar.cc/150',
              };

              return (
                <button
                  key={conversation.id}
                  onClick={() => onSelectConversation(conversation)}
                  className="w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left flex items-center gap-3"
                >
                  <div className="relative">
                    <img
                      src={userInfo.avatar}
                      alt={userInfo.name}
                      className="w-12 h-12 rounded-full"
                    />
                    {conversation.unread_count > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {conversation.unread_count > 9 ? '9+' : conversation.unread_count}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {userInfo.name}
                      </h3>
                      {conversation.last_message_at && (
                        <span className="text-xs text-gray-500 ml-2">
                          {formatTime(conversation.last_message_at)}
                        </span>
                      )}
                    </div>
                    {conversation.last_message && (
                      <p
                        className={`text-sm truncate ${
                          conversation.unread_count > 0
                            ? 'text-gray-900 font-medium'
                            : 'text-gray-500'
                        }`}
                      >
                        {conversation.last_message.content}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

