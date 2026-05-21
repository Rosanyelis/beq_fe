import { useState, useEffect } from "react";
import { KTSVG } from "../../../../_metronic/helpers";

interface AccordionItemProps {
  id: string;
  title: string;
  children: React.ReactNode;
  onReject: () => void;
  onAccept: () => void;
  showConsentimiento?: boolean;
  showInteresLegitimo?: boolean;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  title,
  children,
  onReject,
  onAccept,
  showConsentimiento = false,
  showInteresLegitimo = false,
}) => {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false); // Estado del acordeón
  const [consentimientoStatus, setConsentimientoStatus] = useState<
    "accept" | "reject"
  >("accept");
  const [interesLegitimoStatus, setInteresLegitimoStatus] = useState<
    "accept" | "reject"
  >("accept");

  // Cargar los valores de localStorage al montar el componente
  useEffect(() => {
    const savedConsentimiento = localStorage.getItem(`${id}_consentimiento`) as
      | "accept"
      | "reject";
    const savedInteresLegitimo = localStorage.getItem(
      `${id}_interes_legitimo`
    ) as "accept" | "reject";

    if (savedConsentimiento) {
      setConsentimientoStatus(savedConsentimiento);
    }
    if (savedInteresLegitimo) {
      setInteresLegitimoStatus(savedInteresLegitimo);
    }
  }, [id]); // Solo ejecutamos esto cuando el `id` cambie

  const handleAccordionToggle = () => {
    setIsAccordionOpen((prev) => !prev);
  };

  const handleConsentimiento = (action: "accept" | "reject") => {
    setConsentimientoStatus(action);
    localStorage.setItem(`${id}_consentimiento`, action); // Guardar en localStorage
  };

  const handleInteresLegitimo = (action: "accept" | "reject") => {
    setInteresLegitimoStatus(action);
    localStorage.setItem(`${id}_interes_legitimo`, action); // Guardar en localStorage
  };

  const getPrimaryButtonState = () => {
    if (!showConsentimiento && !showInteresLegitimo) {
      return "accept";
    }

    if (showConsentimiento && !showInteresLegitimo) {
      return consentimientoStatus;
    }

    if (!showConsentimiento && showInteresLegitimo) {
      return interesLegitimoStatus;
    }

    if (
      consentimientoStatus === "accept" &&
      interesLegitimoStatus === "accept"
    ) {
      return "accept";
    } else if (
      consentimientoStatus === "reject" &&
      interesLegitimoStatus === "reject"
    ) {
      return "reject";
    } else {
      return null;
    }
  };

  const primaryButtonState = getPrimaryButtonState();

  return (
    <div className="mb-5">
      <div className="d-flex justify-content-between align-items-center">
        <div
          className="accordion-header py-3 d-flex collapsed"
          data-bs-toggle="collapse"
          data-bs-target={`#${id}`}
          onClick={handleAccordionToggle}
        >
          <span className="accordion-icon">
            <KTSVG
              className="svg-icon svg-icon-4"
              path="media/icons/duotune/abstract/abs011.svg"
            />
          </span>
          <h3 className="fs-4 text-gray-800 fw-bold mb-0 ms-4">{title}</h3>
        </div>

        {/* Botones principales */}
        {!isAccordionOpen && (
          <div className="d-flex gap-2 buttons-header">
            <button
              className={`btn btn-sm btn-outline ${
                primaryButtonState === "reject"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
              style={{
                background:
                  primaryButtonState === "reject" ? "#00049E" : undefined,
                borderColor:
                  primaryButtonState === "reject" ? "#00049E" : undefined,
              }}
              onClick={() => {
                onReject();
                setConsentimientoStatus("reject");
                setInteresLegitimoStatus("reject");
                localStorage.setItem(`${id}_consentimiento`, "reject");
                localStorage.setItem(`${id}_interes_legitimo`, "reject");
              }}
            >
              Rechazar
            </button>
            <button
              className={`btn btn-sm btn-outline ${
                primaryButtonState === "accept"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
              style={{
                background:
                  primaryButtonState === "accept" ? "#00049E" : undefined,
                borderColor:
                  primaryButtonState === "accept" ? "#00049E" : undefined,
              }}
              onClick={() => {
                onAccept();
                setConsentimientoStatus("accept");
                setInteresLegitimoStatus("accept");
                localStorage.setItem(`${id}_consentimiento`, "accept");
                localStorage.setItem(`${id}_interes_legitimo`, "accept");
              }}
            >
              Aceptar
            </button>
          </div>
        )}
      </div>
      <div
        id={id}
        className="fs-6 collapse ps-10 pt-5"
        data-bs-parent="#kt_accordion_2"
      >
        {children}

        <div className="d-flex flex-column align-items-end mb-12">
          {showConsentimiento && (
            <div className="d-flex align-items-center gap-4 mt-4">
              <h5 className="fw-bold">Consentimiento</h5>
              <div className="d-flex gap-2">
                <button
                  className={`btn btn-sm btn-outline ${
                    consentimientoStatus === "reject"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  style={{
                    background:
                      consentimientoStatus === "reject" ? "#00049E" : undefined,
                    borderColor:
                      consentimientoStatus === "reject" ? "#00049E" : undefined,
                  }}
                  onClick={() => handleConsentimiento("reject")}
                >
                  Rechazar
                </button>
                <button
                  className={`btn btn-sm btn-outline ${
                    consentimientoStatus === "accept"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  style={{
                    background:
                      consentimientoStatus === "accept" ? "#00049E" : undefined,
                    borderColor:
                      consentimientoStatus === "accept" ? "#00049E" : undefined,
                  }}
                  onClick={() => handleConsentimiento("accept")}
                >
                  Aceptar
                </button>
              </div>
            </div>
          )}

          {showInteresLegitimo && (
            <div className="d-flex align-items-center gap-4 mt-4">
              <h5 className="fw-bold">Interés legítimo</h5>
              <div className="d-flex gap-2">
                <button
                  className={`btn btn-sm btn-outline ${
                    interesLegitimoStatus === "reject"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  style={{
                    background:
                      interesLegitimoStatus === "reject"
                        ? "#00049E"
                        : undefined,
                    borderColor:
                      interesLegitimoStatus === "reject"
                        ? "#00049E"
                        : undefined,
                  }}
                  onClick={() => handleInteresLegitimo("reject")}
                >
                  Rechazar
                </button>
                <button
                  className={`btn btn-sm btn-outline ${
                    interesLegitimoStatus === "accept"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  style={{
                    background:
                      interesLegitimoStatus === "accept"
                        ? "#00049E"
                        : undefined,
                    borderColor:
                      interesLegitimoStatus === "accept"
                        ? "#00049E"
                        : undefined,
                  }}
                  onClick={() => handleInteresLegitimo("accept")}
                >
                  Aceptar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
