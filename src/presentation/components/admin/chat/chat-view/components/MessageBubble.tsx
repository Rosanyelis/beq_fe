import React from 'react';
import { IMessage } from '../../../../../../domain/models/admin/chat/ChatModel';

interface MessageBubbleProps {
  message: IMessage;
}

/**
 * Componente que renderiza una burbuja de mensaje individual
 * Muestra el texto del mensaje, la hora y el estado de lectura (para mensajes del agente)
 */
const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  // Formatear la hora del mensaje
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  // Determinar si el mensaje es del agente o del cliente
  const isAgentMessage = message.sender === 'agent';
  const isImage = message.message_type === 'image';
  const isVideo = message.message_type === 'video';
  const isAudio = message.message_type === 'audio';
  const isFile =
    message.message_type === 'file' || message.message_type === 'document';

  // Para archivos, intentamos obtener un nombre legible desde la URL
  const getFileName = (url: string) => {
    try {
      const parts = url.split('?')[0].split('/');
      return parts[parts.length - 1] || url;
    } catch {
      return url;
    }
  };

  return (
    <div
      className={`d-flex ${
        isAgentMessage ? 'justify-content-end' : 'justify-content-start'
      }`}
    >
      <div
        className={`rounded-3 p-3 ${
          isAgentMessage
            ? 'bg-primary text-white'
            : 'bg-body border'
        }`}
        style={{
          maxWidth: 'min(70%, 500px)',
          wordWrap: 'break-word',
          boxShadow: isAgentMessage
            ? '0 2px 8px rgba(0,123,255,0.2)'
            : '0 1px 3px rgba(0,0,0,0.1)',
          width: 'fit-content',
          color: isAgentMessage ? undefined : 'var(--bs-body-color)',
          backgroundColor: isAgentMessage ? undefined : 'var(--bs-body-bg)',
          borderColor: isAgentMessage ? undefined : 'var(--bs-border-color)',
        }}
      >
        {/* Contenido del mensaje */}
        <div className="mb-1" style={{ lineHeight: '1.5' }}>
          {isImage ? (
            <a
              href={message.text}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-block' }}
            >
              <img
                src={message.text}
                alt="Imagen del chat"
                style={{
                  maxWidth: '100%',
                  borderRadius: '0.5rem',
                  display: 'block',
                  cursor: 'pointer',
                }}
              />
            </a>
          ) : isVideo ? (
            <div>
              <video
                src={message.text}
                controls
                style={{
                  maxWidth: '100%',
                  borderRadius: '0.5rem',
                  display: 'block',
                }}
              >
                {/* Fallback por si el navegador no soporta el tipo */}
                Tu navegador no soporta la reproducción de video.{' '}
                <a
                  href={message.text}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir video
                </a>
              </video>
            </div>
          ) : isAudio ? (
            <div>
              <audio
                src={message.text}
                controls
                style={{ width: '100%' }}
              >
                Tu navegador no soporta la reproducción de audio.{' '}
                <a
                  href={message.text}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir audio
                </a>
              </audio>
            </div>
          ) : isFile ? (
            <a
              href={message.text}
              target="_blank"
              rel="noopener noreferrer"
              className={`d-flex align-items-center text-decoration-none ${isAgentMessage ? 'text-white' : ''}`}
              style={{ gap: '0.5rem' }}
            >
              <span
                className={`badge rounded-circle fw-bold ${
                  isAgentMessage ? 'bg-light text-primary' : 'bg-primary text-white'
                }`}
                style={{
                  width: '2rem',
                  height: '2rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.9rem',
                }}
              >
                📎
              </span>
              <span
                style={{
                  wordBreak: 'break-all',
                  color: isAgentMessage ? '#ffffff' : 'var(--bs-body-color)',
                  textDecoration: 'underline',
                }}
              >
                {getFileName(message.text)}
              </span>
            </a>
          ) : (
            <span
              style={{
                color: isAgentMessage ? '#ffffff' : 'var(--bs-body-color)',
                wordBreak: 'break-word',
              }}
            >
              {message.text}
            </span>
          )}
        </div>

        {/* Hora y estado de lectura */}
        <div
          className={`d-flex align-items-center gap-2 ${
            isAgentMessage ? 'justify-content-end' : 'justify-content-start'
          }`}
          style={{ fontSize: '0.75rem' }}
        >
          {/* Hora del mensaje */}
          <span className={isAgentMessage ? 'text-white-50' : 'text-muted'}>
            {formatTime(message.timestamp)}
          </span>

          {/* Indicadores de estado de lectura (solo para mensajes del agente) */}
          {isAgentMessage && (
            <span className="text-white-50">
              {message.status === 'sending' && '⏳'}
              {message.status === 'sent' && '✓'}
              {message.status === 'received' && '✓✓'}
              {message.status === 'seen' && '✓✓'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

