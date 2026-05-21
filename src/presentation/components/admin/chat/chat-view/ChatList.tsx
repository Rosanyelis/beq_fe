/**
 * Componente que renderiza la lista de conversaciones del chat
 * 
 * Muestra todas las conversaciones disponibles con:
 * - Nombre del cliente o número de teléfono
 * - Etiqueta de estado (Por Atender, Atendido, Cerrado, Urgencia)
 * - Tienda asociada
 * - Vista previa del último mensaje
 * - Hora del último mensaje
 * - Contador de mensajes no leídos
 * - Agente asignado
 * 
 * Incluye funcionalidad de búsqueda para filtrar conversaciones
 */

import React from 'react';
import { Form, Button } from 'react-bootstrap';
import { IChatConversation, ChatLabel } from '../../../../../domain/models/admin/chat/ChatModel';

interface ChatListProps {
  conversations: IChatConversation[];
  selectedChatId: string | null;
  onSelectChat: (chatId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  loading?: boolean;
  onNewChat?: () => void;
}

/**
 * Función auxiliar para obtener la configuración de colores de una etiqueta
 * @param label - Tipo de etiqueta
 * @returns Configuración con texto, color de fondo y color de texto
 */
const getLabelConfig = (label: ChatLabel) => {
  const configs = {
    'por-atender': { text: 'Por Atender', color: 'warning', bg: '#fff3cd', textColor: '#856404' },
    'atendido': { text: 'Atendido', color: 'info', bg: '#d1ecf1', textColor: '#0c5460' },
    'cerrado': { text: 'Cerrado', color: 'secondary', bg: '#e2e3e5', textColor: '#383d41' },
    'urgencia': { text: 'Urgencia', color: 'danger', bg: '#f8d7da', textColor: '#721c24' },
  };
  return configs[label];
};

/**
 * Componente principal de la lista de chats
 */
const ChatList: React.FC<ChatListProps> = ({
  conversations,
  selectedChatId,
  onSelectChat,
  searchQuery,
  onSearchChange,
  loading = false,
  onNewChat,
}) => {
  /**
   * Función para formatear la hora del último mensaje
   * Muestra hora si es del mismo día, día de la semana si es de esta semana, o fecha si es más antigua
   * @param date - Fecha del mensaje
   * @returns String formateado con la hora o fecha
   */
  const formatTime = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);
    const diffInHours = (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60);

    // Si es del mismo día, mostrar solo la hora
    if (diffInHours < 24) {
      return new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(messageDate);
    }
    // Si es de esta semana, mostrar el día de la semana
    else if (diffInHours < 168) {
      return new Intl.DateTimeFormat('es-ES', {
        weekday: 'short',
      }).format(messageDate);
    }
    // Si es más antiguo, mostrar fecha
    else {
      return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: '2-digit',
      }).format(messageDate);
    }
  };

  /**
   * Función para obtener la vista previa del último mensaje
   * Trunca el texto si es muy largo
   * @param conversation - Conversación de la cual obtener el último mensaje
   * @returns Texto truncado del último mensaje o null si no hay mensajes
   */
  const getLastMessagePreview = (conversation: IChatConversation): string | null => {
    if (conversation.lastMessage) {
      const text = conversation.lastMessage.text;
      return text.length > 40 ? text.substring(0, 40) + '...' : text;
    }
    return null;
  };

  /**
   * Filtrar conversaciones según el query de búsqueda
   * Busca en nombre del cliente, teléfono, contenido del mensaje y nombre de la tienda
   */
  const filteredConversations = conversations.filter((conv) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      conv.client.name?.toLowerCase().includes(searchLower) ||
      conv.client.phone.toLowerCase().includes(searchLower) ||
      conv.lastMessage?.text.toLowerCase().includes(searchLower) ||
      conv.store.name.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div
      className="d-flex flex-column"
      style={{ 
        height: '100%',
        maxHeight: '100%',
        minHeight: '100%',
        overflow: 'hidden',
        backgroundColor: 'var(--bs-body-bg)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ========== HEADER CON BÚSQUEDA ========== */}
      <div
        className="p-3 border-bottom flex-shrink-0"
        style={{ 
          backgroundColor: 'var(--bs-secondary-bg)',
          borderColor: 'var(--bs-border-color)',
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0 fw-bold" style={{ color: 'var(--bs-body-color)' }}>
            Chats
          </h5>
          {onNewChat && (
            <Button
              variant="primary"
              size="sm"
              onClick={onNewChat}
              className="d-flex align-items-center gap-1"
              style={{
                fontWeight: '600',
                padding: '0.4rem 0.8rem',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Nuevo Chat
            </Button>
          )}
        </div>
        {/* Input de búsqueda */}
        <Form.Control
          type="text"
          placeholder="Buscar conversación..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="border rounded-pill"
          style={{ 
            backgroundColor: 'var(--bs-body-bg)',
            color: 'var(--bs-body-color)',
            borderColor: 'var(--bs-border-color)',
            padding: '0.6rem 1rem' 
          }}
        />
      </div>

      {/* ========== LISTA DE CONVERSACIONES ========== */}
      <div
        className="flex-grow-1 overflow-auto position-relative"
        style={{ 
          overflowY: 'auto', 
          overflowX: 'hidden',
          flex: '1 1 auto',
          minHeight: 0,
        }}
      >
        {loading && conversations.length === 0 ? (
          // Indicador de carga solo cuando no hay conversaciones cargadas
          <div className="d-flex flex-column align-items-center justify-content-center p-5">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="text-muted mb-0">Cargando conversaciones...</p>
          </div>
        ) : filteredConversations.length === 0 ? (
          // Mensaje cuando no hay conversaciones o no se encontraron resultados
          <div className="p-4 text-center text-muted">
            {searchQuery
              ? 'No se encontraron conversaciones'
              : 'No hay conversaciones'}
          </div>
        ) : (
          // Renderizar cada conversación
          filteredConversations.map((conversation) => {
            const labelConfig = getLabelConfig(conversation.label);
            const isSelected = selectedChatId === conversation.id;

            return (
              <div
                key={conversation.id}
                onClick={() => onSelectChat(conversation.id)}
                className={`p-3 border-bottom ${
                  isSelected
                    ? 'bg-primary bg-opacity-10 border-primary border-opacity-25'
                    : ''
                }`}
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  borderLeft: isSelected
                    ? '3px solid var(--bs-primary)'
                    : '3px solid transparent',
                  borderColor: 'var(--bs-border-color)',
                  backgroundColor: isSelected 
                    ? undefined 
                    : 'var(--bs-body-bg)',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--bs-secondary-bg)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--bs-body-bg)';
                  }
                }}
              >
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <div className="flex-grow-1" style={{ minWidth: 0 }}>
                    {/* Nombre del cliente y etiqueta */}
                    <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                      <h6
                        className="mb-0 fw-semibold text-truncate"
                        style={{
                          fontSize: '0.95rem',
                          color: isSelected
                            ? 'var(--bs-primary)'
                            : 'var(--bs-body-color)',
                        }}
                      >
                        {conversation.client.name || conversation.client.phone}
                      </h6>
                      {/* Badge de etiqueta */}
                      <span
                        className="badge rounded-pill fw-semibold"
                        style={{
                          backgroundColor: labelConfig.bg,
                          color: labelConfig.textColor,
                          fontSize: '0.7rem',
                          padding: '0.25rem 0.6rem',
                        }}
                      >
                        {labelConfig.text}
                      </span>
                      {/* Contador de mensajes no leídos */}
                      {conversation.unreadCount > 0 && (
                        <span
                          className="badge bg-primary rounded-pill fw-bold"
                          style={{ fontSize: '0.7rem', minWidth: '20px' }}
                        >
                          {conversation.unreadCount}
                        </span>
                      )}
                    </div>

                    {/* Información de la tienda */}
                    <div className="mb-1">
                      <span
                        className="badge d-inline-flex align-items-center gap-1"
                        style={{
                          fontSize: '0.7rem',
                          padding: '0.3rem 0.6rem',
                          fontWeight: '600',
                          backgroundColor: '#e8f4f8',
                          color: '#0d6efd',
                          border: '1px solid #b3d9f0',
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        {conversation.store.name}
                      </span>
                    </div>

                    {/* Vista previa del último mensaje y hora */}
                    {getLastMessagePreview(conversation) && (
                      <div className="d-flex align-items-center justify-content-between gap-2">
                        <p
                          className="mb-0 text-muted text-truncate"
                          style={{ fontSize: '0.85rem', maxWidth: '70%' }}
                        >
                          {getLastMessagePreview(conversation)}
                        </p>
                        {conversation.lastMessage && (
                          <small
                            className="text-muted flex-shrink-0"
                            style={{ fontSize: '0.75rem' }}
                          >
                            {formatTime(conversation.lastMessage.timestamp)}
                          </small>
                        )}
                      </div>
                    )}

                    {/* Información del agente asignado */}
                    <div className="mt-1">
                      <small
                        className="text-muted"
                        style={{ fontSize: '0.7rem', color: '#b5b5c3' }}
                      >
                        {conversation.status.assignedAgent
                          ? `👤 ${conversation.status.assignedAgent.name}`
                          : '⏳ Sin asignar'}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ChatList;
