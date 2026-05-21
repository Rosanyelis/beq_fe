import { useState, useEffect } from "react";
import { toAbsoluteUrl } from "../../../../_metronic/helpers";

interface CookieAlertProps {
  onAcceptCookies: () => void;
}

const CookieAlert: React.FC<CookieAlertProps> = ({ onAcceptCookies }) => {
  const [showAlert, setShowAlert] = useState<boolean>(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookieAccepted");
    if (!cookieAccepted) {
      setShowAlert(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("cookieAccepted", "true");
    setShowAlert(false);
    onAcceptCookies();
  };

  if (!showAlert) return null;

  return (
    <div
      className="alert alert-cookie alert-dismissible fade show fixed-bottom m-0"
      style={{ maxHeight: "82px" }}
      role="alert"
    >
      <div className="d-flex align-items-center gap-4 p-0">
        <img
          src={toAbsoluteUrl("/media/homologacion/cookie.png")}
          alt="cookie"
        />
        <div>
          <h3 className="text-gray-100">Este sitio web utiliza cookies.</h3>
          <span style={{ fontSize: "12px" }}>
            Las utilizamos para ofrecerle la mejor experiencia. Si continúa
            utilizando nuestro sitio web, asumiremos que está feliz de recibir
            todas las cookies en este sitio web.
          </span>
        </div>
      </div>
      <button
        type="button"
        className="btn btn-lg"
        onClick={handleAcceptCookies}
      >
        Aceptar
      </button>
    </div>
  );
};

export default CookieAlert;
