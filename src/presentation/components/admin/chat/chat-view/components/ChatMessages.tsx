import React, { useEffect, useRef } from 'react';
import { IMessage } from '../../../../../../domain/models/admin/chat/ChatModel';
import MessageBubble from './MessageBubble';

interface ChatMessagesProps {
  messages: IMessage[];
  loading?: boolean;
}

/**
 * Componente que renderiza el área de mensajes del chat
 * Muestra todos los mensajes de la conversación y hace scroll automático al final
 */
const ChatMessages: React.FC<ChatMessagesProps> = ({ messages, loading = false }) => {
  // Referencia al elemento del final de los mensajes para hacer scroll automático
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Referencia al contenedor de mensajes para controlar el scroll
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  /**
   * Función para hacer scroll automático al final de los mensajes
   * Se ejecuta solo cuando hay mensajes y no está en loading
   */
  const scrollToBottom = () => {
    if (messagesContainerRef.current && messages.length > 0 && !loading) {
      // Usar scrollTop en lugar de scrollIntoView para evitar afectar el scroll del modal
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  // Efecto que hace scroll al final cuando se agregan nuevos mensajes
  // Solo si no está en loading y hay mensajes
  useEffect(() => {
    if (messages.length > 0 && !loading) {
      // Pequeño delay para asegurar que el DOM se haya actualizado
      setTimeout(() => {
        scrollToBottom();
      }, 100);
    }
  }, [messages, loading]);

  return (
    <div
      ref={messagesContainerRef}
      className="card-body"
      style={{
        backgroundColor: 'var(--bs-secondary-bg)',
        padding: '1rem 1.25rem',
        overflowY: 'auto',
        overflowX: 'hidden',
        height: '100%',
        maxHeight: '100%',
        minHeight: 0,
        position: 'relative',
      }}
    >
      {loading ? (
        // Indicador de carga mientras se cargan los mensajes
        <div className="d-flex flex-column align-items-center justify-content-center h-100">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="text-muted mb-0">Cargando mensajes...</p>
        </div>
      ) : messages.length === 0 ? (
        <div className="d-flex align-items-center justify-content-center h-100">
          <div className="text-center text-muted">
            <p className="fs-5 mb-0">Sin mensajes</p>
            <p className="fs-6 mt-2">Aún no hay mensajes en esta conversación</p>
          </div>
        </div>
      ) : (
        <div className="d-flex flex-column gap-2">
          {/* Renderizar cada mensaje usando el componente MessageBubble */}
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {/* Elemento invisible al final para hacer scroll automático */}
          <div ref={messagesEndRef} />
        </div>
      )}
    </div>
  );
};

export default ChatMessages;

