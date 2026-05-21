import React, { useState } from 'react';
import ModalComponent from '../../shared/Modal';
import ChatView from './chat-view/ChatView';

/**
 * Botón flotante para acceder rápidamente al chat
 * Se muestra en la esquina inferior derecha de la pantalla
 * Abre el chat en un modal
 */
const ChatFloatingButton: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="btn btn-primary rounded-circle shadow-lg"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          backgroundColor: 'var(--bs-primary)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }}
        title="Abrir Chat"
        aria-label="Abrir Chat"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: 'white' }}
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>

      {/* Modal del chat */}
      <ModalComponent
        show={showModal}
        setShowModal={(isOpen: boolean) => {
          if (!isOpen) {
            handleClose();
          }
        }}
        title="Chat"
        widthClass="modal-xl"
        size="xl"
        fullscreen={true}
        buttonAction="Cerrar"
        handleAction={handleClose}
      >
        <div style={{ 
          padding: 0, 
          height: '100%',
          display: 'flex', 
          flexDirection: 'column', 
          overflow: 'hidden' 
        }}>
          {/* Componente de chat */}
          <div style={{ 
            flex: '1 1 auto', 
            overflow: 'hidden', 
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <ChatView />
          </div>
        </div>
      </ModalComponent>
    </>
  );
};

export default ChatFloatingButton;

