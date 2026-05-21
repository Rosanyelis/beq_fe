import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { LoadingButton } from "./LoadingButton";
import { resetPasswordSchema } from "../../../domain/models/auth/ResetPasswordModel";
import { changePassword } from "../../../application/useCases/auth/changePassword";
import { validateResetToken } from "../../../application/useCases/auth/validateResetToken";
import { InputField } from "./InputField";

export default function ConfigPassword() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [resetJwt, setResetJwt] = useState<string | null>(null);

  const showError = (title: string, message: string) => {
    return Swal.fire({
      icon: "error",
      title: title,
      text: message,
      confirmButtonText: "Ok",
      confirmButtonColor: "#F8285A",
    }).then(() => navigate("/auth/login"));
  };

  useEffect(() => {
    const token = new URLSearchParams(location.search).get("token");
    setResetJwt(token);
    if (!token) {
      showError("Ocurrió un error", "Token inválido o expirado.");
      return;
    }

    const validateToken = async () => {
      try {
        const isValid = await validateResetToken(token);
        if (!isValid) {
          showError("Token inválido", "Este token ha expirado o no es válido.");
        }
      } catch (error) {
        showError(
          "Error al validar token",
          "Hubo un problema al validar el token."
        );
      }
    };

    validateToken();
  }, [location, navigate]);

  const formik = useFormik({
    initialValues: { password: "", confirmPassword: "" },
    validationSchema: resetPasswordSchema,
    onSubmit: async (values) => {
      if (!resetJwt) return;

      setLoading(true);
      try {
        await changePassword(values.password, resetJwt);
        Swal.fire({
          icon: "success",
          title: "Contraseña cambiada",
          text: "Tu contraseña ha sido cambiada correctamente.",
          confirmButtonText: "¡Genial!",
          confirmButtonColor: "#F8285A",
        }).then(() => navigate("/auth/login"));
      } catch (error) {
        Swal.fire("Error", "No se pudo cambiar la contraseña.", "error");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <form
      className="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
      noValidate
      onSubmit={formik.handleSubmit}
    >
      <div className="text-center mb-10">
        <h1 className="text-gray-100 fw-bolder mb-12">
          Configurar nueva contraseña
        </h1>
        <div className="text-gray-100 text-center fw-semibold fs-6">
          ¿Ya has restablecido la contraseña?{" "}
          <Link to="/auth/login" className="link-primary">
            Iniciar sesión
          </Link>
        </div>
      </div>

      <InputField
        label="Contraseña"
        type="password"
        name="password"
        placeholder="Ingresa tu contraseña"
        formik={formik}
      />

      <div className="separator separator-content my-14"></div>

      <div className="text-center mb-10">
        <span className="text-primary fw-semibold fs-7">
          Utilice 8 o más caracteres con una combinación de letras, números y
          símbolos.
        </span>
      </div>

      <InputField
        label="Repita la contraseña"
        type="password"
        name="confirmPassword"
        placeholder="Ingresa tu contraseña nuevamente"
        formik={formik}
      />

      <div className="fv-row mb-8">
        <label
          className="form-check form-check-inline"
          htmlFor="kt_login_toc_agree"
        >
          <input
            className="form-check-input"
            type="checkbox"
            id="kt_login_toc_agree"
          />
          <span className="link-primary">
            Estoy de acuerdo &{" "}
            <a
              href="https://keenthemes.com/metronic/?page=faq"
              target="_blank"
              className="ms-1 text-decoration-underline"
            >
              Términos y condiciones.
            </a>
            .
          </span>
        </label>
      </div>

      <LoadingButton
        loading={loading}
        text="Guardar"
        loadingText="Procesando..."
        additionalClass="w-100"
      />
    </form>
  );
}
