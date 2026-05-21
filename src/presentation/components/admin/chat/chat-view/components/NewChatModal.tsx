import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

interface NewChatModalProps {
  show: boolean;
  onHide: () => void;
}

/**
 * Modal para crear un nuevo chat
 * Por ahora solo muestra un formulario para ingresar número y mensaje
 */
const NewChatModal: React.FC<NewChatModalProps> = ({ show, onHide }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const handleClose = () => {
    setPhoneNumber('');
    setMessage('');
    onHide();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Por ahora solo cerrar el modal
    // TODO: Implementar la funcionalidad de crear chat
    console.log('Número:', phoneNumber);
    console.log('Mensaje:', message);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Nuevo Chat</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>
              Número de teléfono <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="tel"
              placeholder="Ingresa el número de teléfono"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
              style={{
                backgroundColor: 'var(--bs-body-bg)',
                color: 'var(--bs-body-color)',
                borderColor: 'var(--bs-border-color)',
              }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Mensaje <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Escribe el mensaje inicial..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              style={{
                backgroundColor: 'var(--bs-body-bg)',
                color: 'var(--bs-body-color)',
                borderColor: 'var(--bs-border-color)',
                resize: 'none',
              }}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" disabled={!phoneNumber.trim() || !message.trim()}>
            Crear Chat
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default NewChatModal;











