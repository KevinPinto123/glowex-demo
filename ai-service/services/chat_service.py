"""
Servicio de chat para comunicación entre usuarios y mentores
"""
from datetime import datetime
from typing import Dict, List, Optional
import secrets

class ChatService:
    """
    Servicio para gestionar mensajes y conversaciones
    """
    
    def __init__(self):
        # Almacenamiento en memoria: {conversation_id: [mensajes]}
        self.conversations: Dict[str, List[Dict]] = {}
        # Mapeo de usuarios a conversaciones: {user_id: [conversation_ids]}
        self.user_conversations: Dict[str, List[str]] = {}
        # Información de conversaciones: {conversation_id: {participants, last_message, etc}}
        self.conversation_info: Dict[str, Dict] = {}
    
    def _generate_conversation_id(self, user1_id: str, user2_id: str) -> str:
        """Genera un ID único para la conversación entre dos usuarios"""
        # Ordenar IDs para que siempre sea el mismo para la misma pareja
        sorted_ids = sorted([user1_id, user2_id])
        return f"conv-{sorted_ids[0]}-{sorted_ids[1]}"
    
    def get_or_create_conversation(self, user1_id: str, user2_id: str) -> str:
        """Obtiene o crea una conversación entre dos usuarios"""
        conversation_id = self._generate_conversation_id(user1_id, user2_id)
        
        if conversation_id not in self.conversations:
            self.conversations[conversation_id] = []
            self.conversation_info[conversation_id] = {
                "id": conversation_id,
                "participants": [user1_id, user2_id],
                "created_at": datetime.now().isoformat(),
                "last_message_at": None,
                "last_message": None
            }
            
            # Agregar a la lista de conversaciones de cada usuario
            if user1_id not in self.user_conversations:
                self.user_conversations[user1_id] = []
            if user2_id not in self.user_conversations:
                self.user_conversations[user2_id] = []
            
            if conversation_id not in self.user_conversations[user1_id]:
                self.user_conversations[user1_id].append(conversation_id)
            if conversation_id not in self.user_conversations[user2_id]:
                self.user_conversations[user2_id].append(conversation_id)
        
        return conversation_id
    
    def send_message(self, sender_id: str, receiver_id: str, content: str) -> Dict:
        """Envía un mensaje entre dos usuarios"""
        if not content or not content.strip():
            raise ValueError("El mensaje no puede estar vacío")
        
        conversation_id = self.get_or_create_conversation(sender_id, receiver_id)
        
        message = {
            "id": f"msg-{secrets.token_hex(8)}",
            "conversation_id": conversation_id,
            "sender_id": sender_id,
            "receiver_id": receiver_id,
            "content": content.strip(),
            "created_at": datetime.now().isoformat(),
            "is_read": False
        }
        
        self.conversations[conversation_id].append(message)
        
        # Actualizar información de la conversación
        self.conversation_info[conversation_id]["last_message_at"] = message["created_at"]
        self.conversation_info[conversation_id]["last_message"] = {
            "content": content[:50] + "..." if len(content) > 50 else content,
            "sender_id": sender_id,
            "created_at": message["created_at"]
        }
        
        return message
    
    def get_messages(self, conversation_id: str, user_id: str, limit: int = 50) -> List[Dict]:
        """Obtiene los mensajes de una conversación"""
        if conversation_id not in self.conversations:
            return []
        
        # Verificar que el usuario es participante
        conv_info = self.conversation_info.get(conversation_id)
        if not conv_info or user_id not in conv_info["participants"]:
            return []
        
        messages = self.conversations[conversation_id]
        # Ordenar por fecha (más recientes primero) y limitar
        sorted_messages = sorted(messages, key=lambda x: x["created_at"], reverse=True)[:limit]
        # Revertir para mostrar más antiguos primero
        return list(reversed(sorted_messages))
    
    def get_conversations(self, user_id: str) -> List[Dict]:
        """Obtiene todas las conversaciones de un usuario"""
        if user_id not in self.user_conversations:
            return []
        
        conversations = []
        for conv_id in self.user_conversations[user_id]:
            conv_info = self.conversation_info[conv_id].copy()
            
            # Obtener el otro participante
            participants = conv_info["participants"]
            other_user_id = participants[0] if participants[1] == user_id else participants[1]
            conv_info["other_user_id"] = other_user_id
            
            # Contar mensajes no leídos
            unread_count = sum(
                1 for msg in self.conversations[conv_id]
                if msg["receiver_id"] == user_id and not msg["is_read"]
            )
            conv_info["unread_count"] = unread_count
            
            conversations.append(conv_info)
        
        # Ordenar por último mensaje (más recientes primero)
        conversations.sort(
            key=lambda x: x["last_message_at"] or x["created_at"],
            reverse=True
        )
        
        return conversations
    
    def mark_as_read(self, conversation_id: str, user_id: str):
        """Marca todos los mensajes de una conversación como leídos para un usuario"""
        if conversation_id not in self.conversations:
            return
        
        for message in self.conversations[conversation_id]:
            if message["receiver_id"] == user_id and not message["is_read"]:
                message["is_read"] = True

