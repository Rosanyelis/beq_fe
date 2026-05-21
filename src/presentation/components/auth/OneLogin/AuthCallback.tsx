import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { handleOneLoginCallback } from "../../../../application/useCases/auth/handleOneLoginCallback";
import { useAuth } from "../../../context/auth/AuthContext";
import { ListLoading } from "../../shared/ListLoading";

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { saveAuth, saveUser } = useAuth();

  useEffect(() => {
    const handleAuthResponse = async () => {
      const code = searchParams.get("code");
      const receivedState = searchParams.get("state");

      try {
        const { auth, user } = await handleOneLoginCallback(
          code!,
          receivedState!,
        );
        saveAuth(auth);
        saveUser(user);
        window.location.href = "/inicio";
      } catch (error: any) {
        console.error("Error en la autenticación:", error);
        navigate("/error", {
          state: { message: "Error en la autenticación con OneLogin" },
        });
      }
    };

    handleAuthResponse();
  }, [searchParams, navigate, saveAuth, saveUser]);

  return <ListLoading itemName="" />;
};

export default AuthCallback;
