import { useState, useEffect, useRef } from 'react';
import { chatAPI, type Message, type Conversation } from '../../services/chatAPI';
import { authAPI } from '../../services/authAPI';
import { Send, ArrowLeft, Loader2 } from 'lucide-react';

interface Props {
  conversation: Conversation;
  otherUserInfo?: {
    name: string;
    avatar?: string;
  };
  onBack: () => void;
  onConversationCreated?: (conversationId: string) => void;
}

export default function ChatWindow({ conversation, otherUserInfo, onBack, onConversationCreated }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUser = authAPI.getStoredUser();

  useEffect(() => {
    // Solo cargar mensajes si no es una conversación temporal
    if (!conversation.id.startsWith('temp-')) {
      loadMessages();
      // Marcar como leído al abrir
      chatAPI.markAsRead(conversation.id).catch(() => {
        // Ignorar errores si la conversación no existe aún
      });
    } else {
      setLoading(false);
      setMessages([]);
    }
  }, [conversation.id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      // Si es una conversación temporal, no cargar mensajes
      if (conversation.id.startsWith('temp-')) {
        setMessages([]);
        setLoading(false);
        return;
      }
      const data = await chatAPI.getMessages(conversation.id);
      setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
      // Si falla y es una conversación temporal, está bien
      if (!conversation.id.startsWith('temp-')) {
        setMessages([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim() || sending) return;

    const content = newMessage.trim();
    setNewMessage('');
    setSending(true);

    try {
      const message = await chatAPI.sendMessage(conversation.other_user_id, content);
      setMessages([...messages, message]);
      
      // Si es una conversación temporal, la conversación real se creó al enviar el mensaje
      if (conversation.id.startsWith('temp-')) {
        // Notificar al padre que se creó la conversación real
        if (onConversationCreated) {
          onConversationCreated(message.conversation_id);
        }
        // Recargar mensajes para obtener la conversación real
        setTimeout(() => {
          loadMessages();
        }, 500);
      } else {
        // Marcar como leído
        await chatAPI.markAsRead(conversation.id);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Restaurar el mensaje si falla
      setNewMessage(content);
    } finally {
      setSending(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return 'Ahora';
    if (minutes < 60) return `Hace ${minutes}m`;
    if (minutes < 1440) return `Hace ${Math.floor(minutes / 60)}h`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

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
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <img
          src={otherUserInfo?.avatar || 'https://i.pravatar.cc/150'}
          alt={otherUserInfo?.name}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h3 className="font-semibold text-gray-900">{otherUserInfo?.name || 'Usuario'}</h3>
          <p className="text-xs text-gray-500">En línea</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => {
          const isOwn = message.sender_id === currentUser?.id;
          return (
            <div
              key={message.id}
              className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  isOwn
                    ? 'bg-purple-500 text-white'
                    : 'bg-white text-gray-900 border border-gray-200'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    isOwn ? 'text-purple-100' : 'text-gray-500'
                  }`}
                >
                  {formatTime(message.created_at)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Escribe un mensaje..."
            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
            disabled={sending}
          />
          <button
            onClick={handleSend}
            disabled={!newMessage.trim() || sending}
            className="px-4 py-2 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {sending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

