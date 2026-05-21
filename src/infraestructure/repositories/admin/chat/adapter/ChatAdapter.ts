/**
 * Funciones de adaptación entre los tipos de la API y los tipos existentes del modelo
 */

import { Chat as ApiChat, Mensaje as ApiMensaje, ChatStatus } from '../../../../../domain/models/admin/chat/ChatApiTypes';
import { IChatConversation, IMessage, IChatClient, IChatStatus, IStore, ChatLabel, IAgent } from '../../../../../domain/models/admin/chat/ChatModel';

/**
 * Mapea el estado de la API (ChatStatus) a la etiqueta del modelo (ChatLabel)
 */
const mapStatusToLabel = (status?: ChatStatus): ChatLabel => {
  if (!status) return 'por-atender';
  
  const statusToLabelMap: Record<ChatStatus, ChatLabel> = {
    [ChatStatus.POR_ATENDER]: 'por-atender',
    [ChatStatus.ATENDIDO]: 'atendido',
    [ChatStatus.CERRADO]: 'cerrado',
    [ChatStatus.URGENTE]: 'urgencia',
  };
  
  return statusToLabelMap[status] || 'por-atender';
};

/**
 * Determina si el chat está abierto o cerrado basado en el estado
 */
const isChatOpen = (status?: ChatStatus): boolean => {
  return status !== ChatStatus.CERRADO;
};

/**
 * Convierte un Chat de la API a IChatConversation del modelo existente
 */
export const adaptApiChatToConversation = (apiChat: ApiChat, messages: IMessage[] = []): IChatConversation => {
  // Debug: Log temporal para ver qué campos vienen de la API
  if (apiChat.assigned_to || apiChat.assigned_user) {
    console.log('Chat asignado detectado:', {
      id: apiChat.id,
      assigned_to: apiChat.assigned_to,
      assigned_user: apiChat.assigned_user,
      assigned_store: apiChat.assigned_store,
      store_id: apiChat.store_id,
      fullChat: apiChat,
    });
  }
  
  // Extraer información del nombre del chat o usar valores por defecto
  const chatName = apiChat.name || `Chat ${apiChat.id}`;
  
  // Crear cliente básico desde el nombre del chat
  const client: IChatClient = {
    id: apiChat.kommo_chat_id,
    name: apiChat.name,
    phone: '', // No disponible en la API
    firstContactDate: new Date(apiChat.created_at),
  };

  // Mapear el agente asignado si existe
  // Prioriza assigned_user (objeto completo) sobre assigned_user_name (legacy)
  let assignedAgent: IAgent | undefined;
  if (apiChat.assigned_to || apiChat.assigned_user) {
    const assignedUserId = apiChat.assigned_user?.id || apiChat.assigned_to;
    
    // Construir el nombre completo del usuario
    let userName: string;
    if (apiChat.assigned_user) {
      // Usar el objeto assigned_user completo
      const { name, paternal_lastname, maternal_lastname } = apiChat.assigned_user;
      const fullName = [name, paternal_lastname, maternal_lastname]
        .filter(Boolean)
        .join(' ')
        .trim();
      userName = fullName || apiChat.assigned_user.name || apiChat.assigned_user.username;
    } else {
      // Fallback a campos legacy
      userName = 
        apiChat.assigned_user_name || 
        `Usuario ${assignedUserId}`;
    }
    
    assignedAgent = {
      id: assignedUserId?.toString() || '',
      name: userName,
    };
  }

  // Crear estado del chat con la información de asignación
  const status: IChatStatus = {
    status: isChatOpen(apiChat.status) ? 'open' : 'closed',
    assignedAgent,
  };

  // Mapear la tienda desde la API o usar valores por defecto
  // Prioriza assigned_store (objeto completo) sobre store_id/store_name (legacy)
  const store: IStore = {
    id: apiChat.assigned_store?.id?.toString() || 
        apiChat.store_id?.toString() || 
        'default',
    name: apiChat.assigned_store?.name || 
          apiChat.store_name || 
          'Tienda Principal',
  };

  // Obtener último mensaje si hay mensajes
  const lastMessage = messages.length > 0 ? messages[messages.length - 1] : undefined;

  // Mapear el estado de la API a la etiqueta
  const label = mapStatusToLabel(apiChat.status);

  return {
    id: apiChat.id.toString(),
    client,
    status,
    lastMessage,
    unreadCount: apiChat.unread_count || 0,
    agents: assignedAgent ? [assignedAgent] : [],
    messages,
    label,
    store,
  };
};

/**
 * Convierte un Mensaje de la API a IMessage del modelo existente
 */
export const adaptApiMensajeToMessage = (apiMensaje: ApiMensaje): IMessage => {
  // Mapear sender: "usuario" -> "agent", "kommo" -> "client"
  const sender: 'agent' | 'client' = apiMensaje.sender === 'usuario' ? 'agent' : 'client';

  // Normalizar flags que pueden venir como boolean, número o string
  const isSent =
    apiMensaje.is_sent === true 

  const isRead =
    apiMensaje.is_read === true 
  // Regla:
  // - Para mensajes del agente (usuario):
  //   - is_sent "falso" (false, 0, '0', 'false', null/undefined) -> reloj (status: 'sending')
  //   - is_sent "verdadero" -> enviado (status: 'sent')
  //   - si además is_read "verdadero" -> visto (status: 'seen')
  // - Para mensajes del cliente (kommo): siempre 'received'
  let status: 'sending' | 'sent' | 'received' | 'seen';
  if (sender === 'agent') {
    if (!isSent) {
      status = 'sending';
    } else if (isRead) {
      status = 'seen';
    } else {
      // is_sent verdadero -> considerar como enviado
      status = 'sent';
    }
  } else {
    status = 'received';
  }

  return {
    id: apiMensaje.id.toString(),
    text: apiMensaje.text,
    timestamp: new Date(apiMensaje.timestamp),
    sender,
    status,
    // Pasamos el tipo de mensaje para que el frontend pueda decidir cómo renderizarlo
    message_type: apiMensaje.message_type,
  };
};

/**
 * Convierte un array de Chats de la API a IChatConversation[]
 */
export const adaptApiChatsToConversations = (apiChats: ApiChat[]): IChatConversation[] => {
  return apiChats.map(chat => adaptApiChatToConversation(chat));
};

/**
 * Convierte un array de Mensajes de la API a IMessage[]
 */
export const adaptApiMensajesToMessages = (apiMensajes: ApiMensaje[]): IMessage[] => {
  return apiMensajes.map(mensaje => adaptApiMensajeToMessage(mensaje));
};

