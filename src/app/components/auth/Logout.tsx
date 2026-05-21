import { useEffect } from "react";
import { Navigate, Routes } from "react-router-dom";
import { useAuth } from "../../../presentation/context/auth/AuthContext";

export default function Logout() {
  const { logout } = useAuth();
  useEffect(() => {
    logout();
    document.location.reload();
  }, [logout]);

  return (
    <Routes>
      <Navigate to="/auth/login" />
    </Routes>
  );
}
