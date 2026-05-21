import { useState, useEffect } from "react";
import CookieAlert from "./cookie/CookieAlert";
import CookieManageModal from "./cookie/CookieManageModal";

const CookieAlertContainer: React.FC = () => {
  const [showManage, setShowManage] = useState<boolean>(false);
  const [cookieAccepted, setCookieAccepted] = useState<boolean>(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookieAccepted");
    setCookieAccepted(cookieAccepted === "true");
  }, [cookieAccepted]);

  useEffect(() => {
    const styleElement = document.createElement("style");
    styleElement.textContent = `
      .manage-cookie-custom {
        padding-left: 8px !important;
        padding-right: 8px !important;
      }
    `;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("cookieAccepted", "true");
    setCookieAccepted(true);
  };

  const handleOpenManage = () => {
    setShowManage(true);
  };

  const handleCloseManage = () => {
    setShowManage(false);
  };

  return (
    <>
      <CookieAlert onAcceptCookies={handleAcceptCookies} />
      {cookieAccepted && (
        <div className="fixed-bottom d-flex justify-content-end">
          <button
            type="button"
            className="btn btn-manage-cookie btn-lg bg-black px-4 manage-cookie-custom d-flex align-items-center"
            style={{ fontWeight: 600, height: "40px" }}
            onClick={handleOpenManage}
          >
            Manage Cookies
          </button>
        </div>
      )}
      <CookieManageModal showManage={showManage} onClose={handleCloseManage} />
    </>
  );
};

export default CookieAlertContainer;
