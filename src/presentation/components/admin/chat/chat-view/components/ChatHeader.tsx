import React, { useState } from 'react';
import { Button, Dropdown, Form } from 'react-bootstrap';
import { IChatConversation, ChatLabel } from '../../../../../../domain/models/admin/chat/ChatModel';
import { IStoreResponse } from '../../../../../../domain/models/generalModel';
import ChatLabelSelector from './ChatLabelSelector';

interface ChatHeaderProps {
  conversation: IChatConversation;
  onCloseChat: () => void;
  onLabelChange: (label: ChatLabel) => void;
  onAssignToMe: () => void;
  onChangeStore: (storeId: number | string) => void;
  storesList: IStoreResponse[];
  currentUserId?: number;
  showDropdown: boolean;
  onToggleDropdown: (show: boolean) => void;
  showLabelDropdown: boolean;
  onToggleLabelDropdown: (show: boolean) => void;
}

/**
 * Componente que renderiza el header del chat
 * Muestra información del cliente, tienda, agente asignado y controles (etiquetas, cerrar, menú)
 */
const ChatHeader: React.FC<ChatHeaderProps> = ({
  conversation,
  onCloseChat,
  onLabelChange,
  onAssignToMe,
  onChangeStore,
  storesList,
  currentUserId,
  showDropdown,
  onToggleDropdown,
  showLabelDropdown,
  onToggleLabelDropdown,
}) => {
  const [showStoreDropdown, setShowStoreDropdown] = useState(false);
  // Obtener configuración de la etiqueta actual
  const getLabelConfig = (label: ChatLabel) => {
    const configs = {
      'por-atender': { text: 'Por Atender', bg: '#fff3cd', color: '#856404' },
      'atendido': { text: 'Atendido', bg: '#d1ecf1', color: '#0c5460' },
      'cerrado': { text: 'Cerrado', bg: '#e2e3e5', color: '#383d41' },
      'urgencia': { text: 'Urgencia', bg: '#f8d7da', color: '#721c24' },
    };
    return configs[label];
  };

  // Formatear fecha para mostrar en el menú
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const labelConfig = getLabelConfig(conversation.label);
  const isChatOpen = conversation.status.status === 'open';
  
  // Verificar si el chat está asignado al usuario actual
  const isAssignedToCurrentUser = 
    currentUserId && 
    conversation.status.assignedAgent?.id === currentUserId.toString();
  
  // Mostrar el botón "Asignarme chat" si no está asignado o está asignado a otro usuario
  const showAssignToMeButton = !isAssignedToCurrentUser;

  return (
    <div
      className="card-header border-bottom"
      style={{
        backgroundColor: 'var(--bs-secondary-bg)',
        padding: '1rem 1.5rem',
        borderColor: 'var(--bs-border-color)',
      }}
    >
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        {/* Información del cliente */}
        <div className="flex-grow-1" style={{ minWidth: '200px' }}>
          <div className="d-flex align-items-center gap-2 mb-1">
            {/* Nombre del cliente o número de teléfono */}
            <h5
              className="mb-0 fw-bold"
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                color: 'var(--bs-body-color)',
              }}
            >
              {conversation.client.name || conversation.client.phone}
            </h5>
            {/* Badge de etiqueta */}
            <span
              className="badge rounded-pill fw-semibold"
              style={{
                backgroundColor: labelConfig.bg,
                color: labelConfig.color,
                fontSize: '0.75rem',
                padding: '0.35rem 0.7rem',
              }}
            >
              {labelConfig.text}
            </span>
          </div>
          {/* Información de agente y tienda */}
          <div className="d-flex align-items-center gap-2 flex-wrap">
            {/* Selector de tienda */}
            <Dropdown show={showStoreDropdown} onToggle={setShowStoreDropdown}>
              <Dropdown.Toggle
                variant="light"
                id="store-dropdown"
                className="btn-sm p-0 border-0"
                style={{
                  fontSize: '0.75rem',
                  padding: '0.4rem 0.8rem',
                  fontWeight: '600',
                  backgroundColor: '#e8f4f8',
                  color: '#0d6efd',
                  border: '1px solid #b3d9f0',
                  borderRadius: '0.375rem',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="me-1"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {conversation.store.name}
              </Dropdown.Toggle>
              <Dropdown.Menu align="start">
                <Dropdown.Header>Seleccionar tienda</Dropdown.Header>
                {storesList.length === 0 ? (
                  <Dropdown.ItemText className="text-muted">
                    No hay tiendas disponibles
                  </Dropdown.ItemText>
                ) : (
                  storesList.map((store) => (
                    <Dropdown.Item
                      key={store.prefix_id}
                      onClick={() => {
                        onChangeStore(store.prefix_id);
                        setShowStoreDropdown(false);
                      }}
                      active={conversation.store.id === store.prefix_id.toString()}
                    >
                      {store.name}
                    </Dropdown.Item>
                  ))
                )}
              </Dropdown.Menu>
            </Dropdown>
            <small className="text-muted">
              {conversation.status.assignedAgent
                ? `👤 ${conversation.status.assignedAgent.name}`
                : '⏳ Sin agente asignado'}
            </small>
          </div>
        </div>

        {/* Controles del header */}
        <div className="d-flex gap-2">
          {/* Botón para asignarse el chat */}
          {showAssignToMeButton && (
            <button
              onClick={onAssignToMe}
              className="btn btn-sm d-flex align-items-center gap-1"
              style={{
                backgroundColor: '#e7f5ff',
                color: '#0d6efd',
                border: '1px solid #b3d9f0',
                borderRadius: '0.5rem',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 1px 3px rgba(13, 110, 253, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0d6efd';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = '#0d6efd';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(13, 110, 253, 0.3)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#e7f5ff';
                e.currentTarget.style.color = '#0d6efd';
                e.currentTarget.style.borderColor = '#b3d9f0';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(13, 110, 253, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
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
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Asignarme chat
            </button>
          )}

          {/* Selector de etiquetas */}
          <ChatLabelSelector
            currentLabel={conversation.label}
            onLabelChange={onLabelChange}
            show={showLabelDropdown}
            onToggle={onToggleLabelDropdown}
          />

          {/* Botón para cerrar chat (solo si está abierto) */}
          {isChatOpen && (
            <button
              onClick={onCloseChat}
              className="btn btn-sm d-flex align-items-center gap-1"
              style={{
                backgroundColor: '#fff5f5',
                color: '#dc3545',
                border: '1px solid #f5c2c7',
                borderRadius: '0.5rem',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 1px 3px rgba(220, 53, 69, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#dc3545';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = '#dc3545';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(220, 53, 69, 0.3)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#fff5f5';
                e.currentTarget.style.color = '#dc3545';
                e.currentTarget.style.borderColor = '#f5c2c7';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(220, 53, 69, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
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
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
              Cerrar
            </button>
          )}

          {/* Menú desplegable con información adicional */}
          <Dropdown show={showDropdown} onToggle={onToggleDropdown}>
            <Dropdown.Toggle
              variant="light"
              id="chat-menu-dropdown"
              className="btn-sm"
              style={{ border: '1px solid #e4e6ef' }}
            >
              ⋮
            </Dropdown.Toggle>
            <Dropdown.Menu align="end" style={{ minWidth: '280px' }}>
              {/* Lista de agentes que han atendido */}
              <Dropdown.Header>Agentes que han atendido</Dropdown.Header>
              {conversation.agents.map((agent) => (
                <Dropdown.Item key={agent.id} disabled>
                  {agent.name}
                </Dropdown.Item>
              ))}
              <Dropdown.Divider />

              {/* Información del cliente */}
              <Dropdown.Header>Información del Cliente</Dropdown.Header>
              <Dropdown.ItemText>
                <div className="mb-1">
                  <strong>Nombre:</strong> {conversation.client.name || 'N/A'}
                </div>
                <div className="mb-1">
                  <strong>Número:</strong> {conversation.client.phone}
                </div>
                <div className="mb-1">
                  <strong>Tienda:</strong> {conversation.store.name}
                </div>
                <div>
                  <strong>Primer contacto:</strong>{' '}
                  {formatDate(conversation.client.firstContactDate)}
                </div>
              </Dropdown.ItemText>
              <Dropdown.Divider />

              {/* Estado del chat */}
              <Dropdown.Header>Estado del Chat</Dropdown.Header>
              <Dropdown.ItemText>
                <span
                  className={`badge ${
                    isChatOpen ? 'bg-success' : 'bg-secondary'
                  }`}
                >
                  {isChatOpen ? 'Abierto' : 'Cerrado'}
                </span>
              </Dropdown.ItemText>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;

