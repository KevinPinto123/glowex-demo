import { useState, useEffect } from 'react';
import { chatAPI, type Conversation } from '../../services/chatAPI';
import { authAPI } from '../../services/authAPI';
import ChatList from './ChatList';
import ChatWindow from './ChatWindow';
import api from '../../services/authAPI';

interface Props {
  initialMentorId?: string;
  initialMentorInfo?: { id: string; name: string; avatar?: string };
}

export default function Chat({ initialMentorId, initialMentorInfo }: Props) {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [otherUserInfo, setOtherUserInfo] = useState<{ name: string; avatar?: string } | null>(null);

  useEffect(() => {
    // Si hay un mentorId inicial, buscar o crear conversación
    if (initialMentorId) {
      console.log('Chat: initialMentorId changed to:', initialMentorId);
      // Limpiar conversación anterior si existe
      setSelectedConversation(null);
      setOtherUserInfo(null);
      
      // Usar un pequeño delay para asegurar que el componente esté montado
      const timer = setTimeout(() => {
        const user = authAPI.getStoredUser();
        if (user?.id) {
          console.log('Chat: Starting chat with mentor:', initialMentorId);
          handleStartChatWithMentor(initialMentorId);
        } else {
          console.warn('Chat: No current user found');
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      // Si no hay initialMentorId, limpiar la conversación seleccionada solo si no hay conversación activa
      if (!selectedConversation) {
        setSelectedConversation(null);
        setOtherUserInfo(null);
      }
    }
  }, [initialMentorId]);

  const handleStartChatWithMentor = async (mentorId: string) => {
    try {
      console.log('=== Starting chat with mentor ===', mentorId);
      // Obtener el usuario actual
      const user = authAPI.getStoredUser();
      if (!user?.id) {
        console.error('No current user found');
        return;
      }
      
      console.log('Current user:', user.id);
      
      // Usar la información del mentor pasada como prop, o intentar obtenerla
      let userInfo: { name: string; avatar?: string };
      if (initialMentorInfo && initialMentorInfo.id === mentorId) {
        // Usar la información pasada directamente
        console.log('Using provided mentor info:', initialMentorInfo);
        userInfo = {
          name: initialMentorInfo.name,
          avatar: initialMentorInfo.avatar
        };
      } else {
        // Intentar obtener desde el backend
        console.log('Fetching mentor info from backend...');
        userInfo = await getUserInfo(mentorId);
      }
      console.log('Mentor info loaded:', userInfo);
      setOtherUserInfo(userInfo);
      
      // Obtener conversaciones
      const conversations = await chatAPI.getConversations();
      console.log('Conversations loaded:', conversations);
      
      // Buscar conversación existente con este mentor
      const existingConv = conversations.find(
        (conv) => conv.other_user_id === mentorId
      );

      if (existingConv) {
        console.log('Found existing conversation:', existingConv.id);
        // Si existe, abrirla
        setSelectedConversation(existingConv);
        // Marcar como leído
        await chatAPI.markAsRead(existingConv.id);
      } else {
        console.log('No existing conversation, creating temporary one');
        // Si no existe, crear una conversación temporal para mostrar el chat
        // La conversación real se creará al enviar el primer mensaje
        const tempConversation: Conversation = {
          id: `temp-${mentorId}`,
          participants: [user.id, mentorId],
          other_user_id: mentorId,
          created_at: new Date().toISOString(),
          last_message_at: null,
          last_message: null,
          unread_count: 0,
        };
        console.log('Setting temporary conversation:', tempConversation);
        setSelectedConversation(tempConversation);
      }
      console.log('=== Chat started successfully ===');
    } catch (error) {
      console.error('Error starting chat with mentor:', error);
      // Aún así, intentar crear conversación temporal
      try {
        const user = authAPI.getStoredUser();
        if (!user?.id) {
          console.error('No current user found for fallback');
          return;
        }
        const userInfo = await getUserInfo(mentorId);
        setOtherUserInfo(userInfo);
        const tempConversation: Conversation = {
          id: `temp-${mentorId}`,
          participants: [user.id, mentorId],
          other_user_id: mentorId,
          created_at: new Date().toISOString(),
          last_message_at: null,
          last_message: null,
          unread_count: 0,
        };
        console.log('Setting fallback conversation:', tempConversation);
        setSelectedConversation(tempConversation);
      } catch (fallbackError) {
        console.error('Error creating fallback conversation:', fallbackError);
      }
    }
  };

  const getUserInfo = async (userId: string): Promise<{ name: string; avatar?: string }> => {
    try {
      // Intentar obtener información del usuario desde el backend
      // Por ahora, usar datos mock o del localStorage
      const allUsers = authAPI.getStoredUser();
      
      // Si es el usuario actual, usar su información
      if (allUsers?.id === userId) {
        return {
          name: allUsers.full_name,
          avatar: allUsers.avatar,
        };
      }

      // Intentar obtener desde el backend
      try {
        const response = await api.get(`/api/auth/user/${userId}`);
        if (response.data.success) {
          return {
            name: response.data.data.full_name,
            avatar: response.data.data.avatar || `https://i.pravatar.cc/150?u=${userId}`,
          };
        }
      } catch (error) {
        console.error('Error fetching user info:', error);
      }
      
      // Si no se puede obtener, usar datos por defecto
      return {
        name: 'Usuario',
        avatar: `https://i.pravatar.cc/150?u=${userId}`,
      };
    } catch (error) {
      console.error('Error getting user info:', error);
      return {
        name: 'Usuario',
        avatar: `https://i.pravatar.cc/150?u=${userId}`,
      };
    }
  };

  useEffect(() => {
    if (selectedConversation && !otherUserInfo) {
      getUserInfo(selectedConversation.other_user_id).then(setOtherUserInfo);
    }
  }, [selectedConversation]);

  const handleConversationCreated = async (conversationId: string) => {
    // Recargar conversaciones para obtener la real
    try {
      const conversations = await chatAPI.getConversations();
      const realConv = conversations.find(conv => conv.id === conversationId);
      if (realConv) {
        setSelectedConversation(realConv);
        const userInfo = await getUserInfo(realConv.other_user_id);
        setOtherUserInfo(userInfo);
      }
    } catch (error) {
      console.error('Error loading real conversation:', error);
    }
  };

  if (selectedConversation && otherUserInfo) {
    return (
      <ChatWindow
        conversation={selectedConversation}
        otherUserInfo={otherUserInfo}
        onBack={() => {
          setSelectedConversation(null);
          setOtherUserInfo(null);
        }}
        onConversationCreated={handleConversationCreated}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)]">
      <div className="card h-full p-0 overflow-hidden">
        <ChatList
          onSelectConversation={setSelectedConversation}
          onGetUserInfo={getUserInfo}
        />
      </div>
    </div>
  );
}

