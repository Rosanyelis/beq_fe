import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Button } from 'react-bootstrap';
import { useQuery } from '@tanstack/react-query';
import { getAll } from '../../../../../../application/useCases/admin/variableUnifere/getAll';
import { IListItem } from '../../../../../../domain/models/admin/variableUnifere/ModuleModel';
import { stringifyRequestQuery } from '../../../../../../_metronic/helpers';

interface ChatInputProps {
  newMessage: string;
  setNewMessage: (message: string) => void;
  selectedFiles: File[];
  setSelectedFiles: (files: File[]) => void;
  onSendMessage: () => void;
  onRetrySend?: () => void;
  failedMessage?: string | null;
  isDisabled: boolean;
  isChatClosed?: boolean;
}

/**
 * Componente que renderiza la caja de envío de mensajes
 * Incluye un textarea que se expande automáticamente y un botón de enviar
 * Incluye autocompletado de respuestas rápidas al escribir "/"
 */
const ChatInput: React.FC<ChatInputProps> = ({
  newMessage,
  setNewMessage,
  selectedFiles,
  setSelectedFiles,
  onSendMessage,
  onRetrySend,
  failedMessage,
  isDisabled,
  isChatClosed = false,
}) => {
  // Referencia al textarea para controlar su altura
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Estado para controlar el autocompletado
  const [showQuickMessages, setShowQuickMessages] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  // Límite de archivos y tamaño (según especificación del backend)
  const MAX_FILES = 10;
  const MAX_FILE_SIZE_MB = 50;

  // Detectar si se está escribiendo "/" y extraer el término de búsqueda
  useEffect(() => {
    const slashIndex = newMessage.lastIndexOf('/');
    
    if (slashIndex !== -1) {
      // Hay un "/", verificar si hay texto después sin espacios
      const textAfterSlash = newMessage.substring(slashIndex + 1);
      const hasSpaceAfterSlash = textAfterSlash.includes(' ');
      const hasNewlineAfterSlash = textAfterSlash.includes('\n');
      
      // Mostrar autocompletado solo si no hay espacio ni salto de línea después del "/"
      if (!hasSpaceAfterSlash && !hasNewlineAfterSlash) {
        setShowQuickMessages(true);
        setSearchTerm(textAfterSlash.toLowerCase());
      } else {
        setShowQuickMessages(false);
        setSearchTerm('');
      }
    } else {
      setShowQuickMessages(false);
      setSearchTerm('');
    }
  }, [newMessage]);

  // Construir query para obtener admin_quick_messages
  const queryString = useMemo(() => {
    const queryState = {
      page: 1,
      pageSize: 100,
      search: '',
      filter: {
        table_name: 'admin_quick_messages',
        isActive: true,
      },
      
    };
    return stringifyRequestQuery(queryState);
  }, []);

  // Obtener las respuestas rápidas
  const { data: quickMessagesResponse, isLoading: loadingQuickMessages } = useQuery({
    queryKey: ['admin_quick_messages_chat', queryString],
    queryFn: () => getAll({ query: queryString }),
    enabled: showQuickMessages,
    refetchOnWindowFocus: false,
  });

  // Filtrar y ordenar las respuestas según el término de búsqueda
  const filteredQuickMessages = useMemo(() => {
    if (!quickMessagesResponse?.data) return [];
    
    let filtered = quickMessagesResponse.data;

    if (searchTerm) {
      filtered = filtered.filter((item: IListItem) =>
        item.name?.toLowerCase().includes(searchTerm) ||
        item.description?.toLowerCase().includes(searchTerm)
      );
    }

    return filtered;
  }, [quickMessagesResponse, searchTerm]);

  // Resetear el índice seleccionado cuando cambian los resultados
  useEffect(() => {
    if (filteredQuickMessages.length > 0) {
      setSelectedIndex(0);
    }
  }, [filteredQuickMessages.length]);

  /**
   * Función para auto-expandir el textarea según el contenido
   * El textarea crece hasta un máximo de 120px, luego muestra scroll
   */
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewMessage(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  /**
   * Maneja la selección de archivos desde el input
   */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const existing = selectedFiles || [];
    const combined = [...existing, ...files];

    // Validar cantidad máxima
    if (combined.length > MAX_FILES) {
      alert(`Solo puedes adjuntar hasta ${MAX_FILES} archivos por mensaje.`);
      e.target.value = '';
      return;
    }

    // Validar tamaño máximo por archivo
    const oversized = combined.find((file) => file.size > MAX_FILE_SIZE_MB * 1024 * 1024);
    if (oversized) {
      alert(`El archivo "${oversized.name}" supera el límite de ${MAX_FILE_SIZE_MB} MB.`);
      e.target.value = '';
      return;
    }

    setSelectedFiles(combined);
    e.target.value = '';
  };

  const handleRemoveFile = (index: number) => {
    const updated = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updated);
  };

  /**
   * Función para insertar una respuesta rápida seleccionada
   */
  const insertQuickMessage = (message: IListItem) => {
    const slashIndex = newMessage.lastIndexOf('/');
    if (slashIndex !== -1) {
      const beforeSlash = newMessage.substring(0, slashIndex);
      const messageText = message.name || '';
      setNewMessage(beforeSlash + messageText + ' ');
      setShowQuickMessages(false);
      setSearchTerm('');
      // Enfocar el textarea después de insertar
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 0);
    }
  };

  /**
   * Función para manejar las teclas del teclado
   * Enter: envía el mensaje o selecciona respuesta rápida
   * Shift+Enter: nueva línea
   * ArrowUp/ArrowDown: navegar por las respuestas rápidas
   * Escape: cerrar el autocompletado
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showQuickMessages && filteredQuickMessages.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => 
          prev < filteredQuickMessages.length - 1 ? prev + 1 : prev
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        return;
      }
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        insertQuickMessage(filteredQuickMessages[selectedIndex]);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowQuickMessages(false);
        setSearchTerm('');
        return;
      }
    }

    // Comportamiento normal del Enter
    if (e.key === 'Enter' && !e.shiftKey && !showQuickMessages) {
      e.preventDefault();
      onSendMessage();
    }
  };

  /**
   * Resetear la altura del textarea después de enviar el mensaje
   */
  useEffect(() => {
    if (!newMessage && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = '40px';
    }
  }, [newMessage]);

  // Scroll al elemento seleccionado en el dropdown
  useEffect(() => {
    if (showQuickMessages && dropdownRef.current) {
      const selectedElement = dropdownRef.current.querySelector(
        `[data-index="${selectedIndex}"]`
      ) as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex, showQuickMessages]);

  return (
    <div
      className="card-footer border-top"
      style={{
        backgroundColor: 'var(--bs-body-bg)',
        padding: '0.5rem 1rem',
        margin: 0,
        borderColor: 'var(--bs-border-color)',
      }}
    >
      <div className="d-flex align-items-end gap-2">
        {/* Textarea para escribir el mensaje */}
        <div className="flex-grow-1 position-relative">
          <textarea
            ref={textareaRef}
            rows={1}
            placeholder="Escribe un mensaje... (escribe / para ver respuestas rápidas)"
            value={newMessage}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            className="form-control border rounded-3"
            style={{
              fontSize: '0.9375rem',
              padding: '0.5rem 1rem',
              borderColor: 'var(--bs-border-color)',
              backgroundColor: 'var(--bs-body-bg)',
              color: 'var(--bs-body-color)',
              resize: 'none',
              minHeight: '40px',
              maxHeight: '120px',
              overflowY: 'auto',
              lineHeight: '1.4',
              height: '40px',
              margin: 0,
            }}
            disabled={isDisabled}
          />
          
          {/* Dropdown de respuestas rápidas */}
          {showQuickMessages && (
            <div
              ref={dropdownRef}
              className="position-absolute"
              style={{
                bottom: '100%',
                left: 0,
                right: 0,
                marginBottom: '0.5rem',
                backgroundColor: 'var(--bs-body-bg)',
                border: '1px solid var(--bs-border-color)',
                borderRadius: '0.375rem',
                boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
                maxHeight: '200px',
                overflowY: 'auto',
                zIndex: 1000,
              }}
            >
              {loadingQuickMessages ? (
                <div className="p-3 text-center text-muted" style={{ fontSize: '0.875rem' }}>
                  Cargando respuestas...
                </div>
              ) : filteredQuickMessages.length === 0 ? (
                <div className="p-3 text-center text-muted" style={{ fontSize: '0.875rem' }}>
                  No se encontraron respuestas
                </div>
              ) : (
                filteredQuickMessages.map((message: IListItem, index: number) => (
                  <div
                    key={message.id}
                    data-index={index}
                    onClick={() => insertQuickMessage(message)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    style={{
                      padding: '0.5rem 1rem',
                      cursor: 'pointer',
                      backgroundColor: index === selectedIndex 
                        ? 'var(--bs-primary)' 
                        : 'transparent',
                      color: index === selectedIndex 
                        ? 'white' 
                        : 'var(--bs-body-color)',
                      fontSize: '0.875rem',
                      borderBottom: index < filteredQuickMessages.length - 1 
                        ? '1px solid var(--bs-border-color)' 
                        : 'none',
                    }}
                  >
                    <div style={{ fontWeight: '500' }}>{message.name}</div>
                    {message.description && (
                      <div
                        style={{
                          fontSize: '0.75rem',
                          opacity: 0.8,
                          marginTop: '0.25rem',
                        }}
                      >
                        {message.description}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Botones de adjuntar archivo y enviar */}
        <div className="d-flex align-items-center gap-2">
          {/* Botón / input para seleccionar archivos */}
          <div className="position-relative">
            <label
              className={`btn btn-light border-0 rounded-circle d-flex align-items-center justify-content-center p-0 ${
                isDisabled ? 'disabled' : ''
              }`}
              style={{
                width: '40px',
                height: '40px',
                minWidth: '40px',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
              }}
            >
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                disabled={isDisabled}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0,
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                }}
              />
              {/* Ícono de clip mejor definido (SVG) */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21.44 11.05l-9.19 9.19a5 5 0 0 1-7.07-7.07l9.19-9.19a3.5 3.5 0 0 1 4.95 4.95l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
            </label>
          </div>

          {/* Botón de enviar */}
          <Button
            variant="primary"
            onClick={(e) => {
              e.preventDefault();
              onSendMessage();
            }}
            disabled={(!newMessage.trim() && selectedFiles.length === 0) || isDisabled}
            className="rounded-circle d-flex align-items-center justify-content-center p-0"
            style={{
              width: '40px',
              height: '40px',
              minWidth: '40px',
              fontWeight: '600',
              flexShrink: 0,
              border: 'none',
            }}
          >
            {/* Ícono de flecha para enviar */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </Button>
        </div>
      </div>

      {/* Lista de archivos seleccionados */}
      {selectedFiles.length > 0 && (
        <div className="mt-2 d-flex flex-wrap gap-2">
          {selectedFiles.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="d-flex align-items-center px-2 py-1 rounded-pill"
              style={{
                backgroundColor: 'var(--bs-secondary-bg)',
                border: '1px solid var(--bs-border-color)',
                maxWidth: '100%',
              }}
            >
              <span
                className="me-2"
                style={{
                  maxWidth: '160px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontSize: '0.8rem',
                }}
                title={file.name}
              >
                {file.name}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-link p-0 ms-1"
                onClick={() => handleRemoveFile(index)}
                disabled={isDisabled}
                style={{ fontSize: '0.8rem' }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Mensaje de error con botón de reintentar */}
      {failedMessage && onRetrySend && (
        <div className="d-flex align-items-center justify-content-between gap-2 mt-2 p-2 rounded" style={{ backgroundColor: '#fff3cd', border: '1px solid #ffc107' }}>
          <div className="flex-grow-1">
            <small className="text-danger d-block" style={{ fontSize: '0.75rem', fontWeight: '600' }}>
              ⚠️ Error al enviar el mensaje
            </small>
            <small className="text-muted d-block mt-1" style={{ fontSize: '0.7rem' }}>
              {failedMessage.length > 50 ? failedMessage.substring(0, 50) + '...' : failedMessage}
            </small>
          </div>
          <Button
            variant="warning"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              onRetrySend?.();
            }}
            disabled={isDisabled}
            className="flex-shrink-0"
            style={{
              fontSize: '0.75rem',
              fontWeight: '600',
              padding: '0.25rem 0.75rem',
            }}
          >
            Reintentar
          </Button>
        </div>
      )}

      {/* Mensaje informativo cuando el chat está cerrado */}
      {isChatClosed && !failedMessage && (
        <small
          className="text-muted d-block mt-1 text-center"
          style={{ fontSize: '0.75rem' }}
        >
          Este chat está cerrado. No se pueden enviar más mensajes.
        </small>
      )}
    </div>
  );
};

export default ChatInput;

