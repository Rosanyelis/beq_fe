import React, { useState } from 'react';
import ModalComponent from '../../shared/Modal';
import { Body } from './new-item/components/Body';
import { useQueryClient } from '@tanstack/react-query';

/**
 * Botón flotante para crear rápidamente una cotización
 * Se muestra en la esquina inferior derecha de la pantalla
 * Abre el formulario de creación en un modal
 */
const ServiceSheetFloatingButton: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const queryClient = useQueryClient();

  const handleClick = () => {
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const handleSuccess = () => {
    // Invalidar todas las queries relacionadas para recargar las listas
    queryClient.invalidateQueries({
      predicate: (query) => {
        const key = query.queryKey[0] as string;
        return (
          key === "service-sheet-list" ||
          key.startsWith("service_sheet-") ||
          key === "service-sheets-by-state"
        );
      },
    });
    
    // Cerrar el modal
    setShowModal(false);
  };

  return (
    <>
      {/* Ocultar el botón cuando el modal está abierto para evitar problemas de aria-hidden */}
      {!showModal && (
        <button
          onClick={handleClick}
          className="btn btn-success rounded-circle shadow-lg"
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
            backgroundColor: 'var(--bs-success)',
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
        title="Crear Cotización"
        aria-label="Crear Cotización"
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
          <path d="M12 5v14M5 12h14"></path>
        </svg>
        </button>
      )}

      {/* Modal de creación de hoja de servicio */}
      <ModalComponent
        show={showModal}
        setShowModal={(isOpen: boolean) => {
          if (!isOpen) {
            handleClose();
          }
        }}
        title="Crear Cotización"
        widthClass="modal-xl"
        size="xl"
        fullscreen={true}
        buttonAction="Cerrar"
        handleAction={handleClose}
      >
        <div style={{ 
          padding: '1rem', 
          height: '100%',
          display: 'flex', 
          flexDirection: 'column', 
          overflow: 'auto' 
        }}>
          {/* Componente de formulario de cotización */}
          <div style={{ 
            flex: '1 1 auto', 
            overflow: 'auto',
            minHeight: 0,
          }}>
            <Body 
              onSuccess={handleSuccess}
              onCancel={handleClose}
            />
          </div>
        </div>
      </ModalComponent>
    </>
  );
};

export default ServiceSheetFloatingButton;

