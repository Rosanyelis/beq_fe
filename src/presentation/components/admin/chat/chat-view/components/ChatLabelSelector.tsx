import React from 'react';
import { Dropdown } from 'react-bootstrap';
import { ChatLabel } from '../../../../../../domain/models/admin/chat/ChatModel';

interface ChatLabelSelectorProps {
  currentLabel: ChatLabel;
  onLabelChange: (label: ChatLabel) => void;
  show: boolean;
  onToggle: (show: boolean) => void;
}

/**
 * Configuración de las etiquetas disponibles con sus colores
 */
const AVAILABLE_LABELS: {
  value: ChatLabel;
  text: string;
  color: string;
  bg: string;
}[] = [
  { value: 'por-atender', text: 'Por Atender', color: '#856404', bg: '#fff3cd' },
  { value: 'atendido', text: 'Atendido', color: '#0c5460', bg: '#d1ecf1' },
  { value: 'cerrado', text: 'Cerrado', color: '#383d41', bg: '#e2e3e5' },
  { value: 'urgencia', text: 'Urgencia', color: '#721c24', bg: '#f8d7da' },
];

/**
 * Componente que renderiza el selector de etiquetas para el chat
 * Permite cambiar la etiqueta del chat (Por Atender, Atendido, Cerrado, Urgencia)
 */
const ChatLabelSelector: React.FC<ChatLabelSelectorProps> = ({
  currentLabel,
  onLabelChange,
  show,
  onToggle,
}) => {
  // Obtener la configuración de la etiqueta actual
  const currentLabelConfig = AVAILABLE_LABELS.find(
    (label) => label.value === currentLabel
  ) || AVAILABLE_LABELS[0];

  return (
    <Dropdown show={show} onToggle={onToggle}>
      <Dropdown.Toggle
        variant="light"
        id="label-dropdown"
        className="btn-sm"
        style={{ border: '1px solid #e4e6ef' }}
      >
        Etiqueta
      </Dropdown.Toggle>
      <Dropdown.Menu align="end">
        <Dropdown.Header>Cambiar etiqueta</Dropdown.Header>
        {/* Renderizar cada etiqueta disponible */}
        {AVAILABLE_LABELS.map((label) => (
          <Dropdown.Item
            key={label.value}
            onClick={() => onLabelChange(label.value)}
            active={currentLabel === label.value}
          >
            <span
              className="badge rounded-pill me-2"
              style={{
                backgroundColor: label.bg,
                color: label.color,
                fontSize: '0.7rem',
                padding: '0.25rem 0.5rem',
              }}
            >
              {label.text}
            </span>
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default ChatLabelSelector;

