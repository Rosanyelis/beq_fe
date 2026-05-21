import { useState } from "react";
import { beginAuth } from "../../../../infraestructure/services/auth/beginAuth";

const OneLoginButton = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    try {
      setIsLoading(true);

      const state = crypto.randomUUID();
      const nonce = crypto.randomUUID();

      sessionStorage.setItem("oneLoginState", state);
      sessionStorage.setItem("oneLoginNonce", nonce);

      beginAuth({ state, nonce });
    } catch (error) {
      console.error("Error al iniciar autenticación:", error);
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogin}
      disabled={isLoading}
      className="btn btn-sm btn-outline btn-flex btn-text-gray-500 bg-state-light flex-center text-nowrap w-70"
      style={{ margin: "0 auto", display: "block" }}
    >
      Inicia sesión con One Login
      {isLoading && (
        <span
          className="spinner-border spinner-border-sm ms-2"
          role="status"
          aria-hidden="true"
        ></span>
      )}
    </button>
  );
};

export default OneLoginButton;
