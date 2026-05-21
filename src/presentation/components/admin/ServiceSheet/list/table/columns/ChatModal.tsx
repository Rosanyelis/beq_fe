import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import ModalComponent from '../../../../../../../presentation/components/shared/Modal';
import ChatView from '../../../../../admin/chat/chat-view/ChatView';
import { useAlertContext } from '../../../../../../hooks/shared/useAlertContext';

interface ChatModalProps {
  show: boolean;
  onClose: () => void;
  pdfLink?: string | null;
}

/**
 * Modal que muestra el módulo de chat con el link del PDF copiado
 */
export const ChatModal: React.FC<ChatModalProps> = ({ show, onClose, pdfLink }) => {
  const { notificationService } = useAlertContext();
  const [linkCopied, setLinkCopied] = useState(false);

  // Copiar el link al portapapeles cuando se abre el modal
  useEffect(() => {
    if (show && pdfLink) {
      copyToClipboard(pdfLink);
    }
  }, [show, pdfLink]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setLinkCopied(true);
      notificationService.success('Link del PDF copiado al portapapeles');
      
      // Resetear el estado después de 3 segundos
      setTimeout(() => {
        setLinkCopied(false);
      }, 3000);
    } catch (error) {
      console.error('Error al copiar al portapapeles:', error);
      notificationService.error('Error al copiar el link');
    }
  };

  const handleCopyAgain = () => {
    if (pdfLink) {
      copyToClipboard(pdfLink);
    }
  };

  // Detectar si está en modo oscuro
  const isDarkMode = document.documentElement.getAttribute('data-bs-theme') === 'dark';

  return (
    <ModalComponent
      show={show}
      setShowModal={(isOpen: boolean) => {
        if (!isOpen) {
          onClose();
        }
      }}
      title="Enviar PDF por Chat"
      widthClass="modal-xl"
      size="xl"
      fullscreen={true}
      buttonAction="Cerrar"
      handleAction={onClose}
    >
      <div style={{ 
        padding: 0, 
        height: '100%',
        display: 'flex', 
        flexDirection: 'column', 
        overflow: 'hidden' 
      }}>
        {/* Banner informativo con el link copiado */}
        {pdfLink && (
          <div
            className={`d-flex align-items-center justify-content-between p-3 border-bottom ${
              linkCopied ? 'bg-success bg-opacity-10' : 'bg-info bg-opacity-10'
            }`}
            style={{
              backgroundColor: linkCopied 
                ? (isDarkMode ? 'rgba(25, 135, 84, 0.2)' : 'rgba(25, 135, 84, 0.1)')
                : (isDarkMode ? 'rgba(13, 110, 253, 0.2)' : 'rgba(13, 110, 253, 0.1)'),
              borderColor: linkCopied
                ? (isDarkMode ? 'rgba(25, 135, 84, 0.3)' : 'rgba(25, 135, 84, 0.25)')
                : (isDarkMode ? 'rgba(13, 110, 253, 0.3)' : 'rgba(13, 110, 253, 0.25)'),
              color: 'var(--bs-body-color)',
              flexShrink: 0,
            }}
          >
            <div className="flex-grow-1">
              <small 
                className="d-block fw-bold" 
                style={{ 
                  fontSize: '0.875rem',
                  color: linkCopied 
                    ? (isDarkMode ? '#75b798' : '#198754')
                    : (isDarkMode ? '#6ea8fe' : '#0d6efd'),
                }}
              >
                {linkCopied ? '✓ Link copiado al portapapeles' : 'Link del PDF listo para pegar'}
              </small>
              <small
                className="d-block mt-1 text-truncate"
                style={{ 
                  fontSize: '0.75rem', 
                  maxWidth: '70%',
                  color: 'var(--bs-secondary-color)',
                }}
                title={pdfLink}
              >
                {pdfLink}
              </small>
            </div>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={handleCopyAgain}
              style={{ flexShrink: 0, marginLeft: '1rem' }}
            >
              {linkCopied ? 'Copiar de nuevo' : 'Copiar'}
            </Button>
          </div>
        )}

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
  );
};

