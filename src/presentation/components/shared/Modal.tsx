import { Modal, Button } from "react-bootstrap";
import React from "react";

interface MyModalProps {
    show: boolean;
    setShowModal: (show: boolean) => void;
    handleAction?: () => void; // ahora es opcional
    title: string;
    children: React.ReactNode;
    widthClass?: string;
    buttonAction?: string;
    iconTitle?: React.ReactNode;
    size?: "sm" | "lg" | "xl";
    fullscreen?: boolean;
}

export default function ModalComponent({
    show,
    setShowModal,
    handleAction,
    title,
    children,
    widthClass = "modal-lg",
    buttonAction,
    iconTitle,
    size,
    fullscreen = false,
}: MyModalProps) {
    return (
        <Modal 
           
            show={show}
            onHide={() => setShowModal(!show)}
            centered
            keyboard={true}
            dialogClassName={widthClass}
            size={size}
            fullscreen={fullscreen ? true : undefined}
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    <div className="d-flex align-items-center gap-2">
                        {iconTitle && iconTitle}
                        <span>{title}</span>
                    </div>
                </Modal.Title>
            </Modal.Header>

            <Modal.Body style={fullscreen ? { 
              padding: 0, 
              height: 'calc(100vh - 140px)', 
              maxHeight: 'calc(100vh - 140px)',
              display: 'flex', 
              flexDirection: 'column', 
              overflow: 'hidden' 
            } : undefined}>
                {children}
            </Modal.Body>

            {buttonAction && (
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleAction}>
                        {buttonAction}
                    </Button>
                </Modal.Footer>
            )}
        </Modal>
    );
}
