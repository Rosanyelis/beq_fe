import { FC, useState, useEffect } from "react";
import { WithChildren } from "../../../_metronic/helpers";
import { LayoutSplashScreen } from "../../../_metronic/layout/core";
import { useAuth } from "../../context/auth/AuthContext";
import { UserModel } from "../../../app/components/auth";

export const AuthInit: FC<WithChildren> = ({ children }) => {
  const { auth, currentUser, logout } = useAuth();
  const [showSplashScreen, setShowSplashScreen] = useState(true);

  useEffect(() => {
    const token = auth?.Jwt;

    if (token && currentUser) {
      // Usuario y token válidos, continuar
    } else if (token && !currentUser) {
      // Token existe pero no hay usuario, limpiar
      console.warn("Token sin usuario, limpiando autenticación");
      logout();
    } else {
      // No hay token, limpiar
      logout();
    }

    setShowSplashScreen(false);
  }, []);

  return showSplashScreen ? <LayoutSplashScreen /> : <>{children}</>;
};
