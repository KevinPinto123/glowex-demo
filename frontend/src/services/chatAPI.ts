import api from './authAPI';

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
  is_read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  other_user_id: string;
  created_at: string;
  last_message_at: string | null;
  last_message: {
    content: string;
    sender_id: string;
    created_at: string;
  } | null;
  unread_count: number;
}

export interface SendMessageRequest {
  receiver_id: string;
  content: string;
}

export const chatAPI = {
  getConversations: async (): Promise<Conversation[]> => {
    const response = await api.get('/api/chat/conversations');
    return response.data.data;
  },

  getMessages: async (conversationId: string, limit: number = 50): Promise<Message[]> => {
    const response = await api.get(`/api/chat/conversation/${conversationId}/messages`, {
      params: { limit },
    });
    return response.data.data;
  },

  sendMessage: async (receiverId: string, content: string): Promise<Message> => {
    const response = await api.post('/api/chat/send', {
      receiver_id: receiverId,
      content,
    });
    return response.data.data;
  },

  markAsRead: async (conversationId: string): Promise<void> => {
    await api.post(`/api/chat/conversation/${conversationId}/read`);
  },
};

