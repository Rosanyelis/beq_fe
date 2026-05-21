import { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { LoadingButton } from "./LoadingButton";
import { InputField } from "./InputField";
import { sendRecoveryCode } from "../../../application/useCases/auth/sendRecoveryCode";
import { verifyRecoveryCode } from "../../../application/useCases/auth/verifyRecoveryCode";
import { resetPasswordWithCode } from "../../../application/useCases/auth/resetPasswordWithCode";

type Step = 1 | 2 | 3;

const emailSchema = Yup.object().shape({
  email: Yup.string().email("Email inválido").required("Requerido"),
});

const codeSchema = Yup.object().shape({
  verificationCode: Yup.string()
    .required("Requerido")
    .matches(/^\d{4}$/g, "Debe ser un código de 4 dígitos"),
});

const passwordSchema = Yup.object().shape({
  password: Yup.string().min(6, "Mínimo 6 caracteres").required("Requerido"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
    .required("Requerido"),
});

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");

  const formik = useFormik({
    enableReinitialize: true,
    initialValues:
      step === 1
        ? { email }
        : step === 2
        ? { verificationCode }
        : { password: "", confirmPassword: "" },
    validationSchema: step === 1 ? emailSchema : step === 2 ? codeSchema : passwordSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        if (step === 1) {
          const message = await sendRecoveryCode(values.email);
          setEmail(values.email);
          await Swal.fire({
            icon: "success",
            title: "Código enviado",
            text: message || "Hemos enviado un código a tu correo.",
            confirmButtonColor: "#171395",
          });
          setStep(2);
        } else if (step === 2) {
          const message = await verifyRecoveryCode(email, values.verificationCode);
          setVerificationCode(values.verificationCode);
          await Swal.fire({
            icon: "success",
            title: "Código verificado",
            text: message || "Código validado correctamente.",
            confirmButtonColor: "#171395",
          });
          setStep(3);
        } else {
          const message = await resetPasswordWithCode(
            email,
            values.password,
            verificationCode,
          );
          await Swal.fire({
            icon: "success",
            title: "Contraseña actualizada",
            text: message || "Tu contraseña ha sido actualizada.",
            confirmButtonColor: "#171395",
          });
          navigate("/auth/login");
        }
      } catch (error: any) {
        const backendError = error?.message || "Ha ocurrido un error";
        Swal.fire({
          icon: "error",
          title: "Error",
          text: backendError,
          confirmButtonColor: "#171395",
        });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <form
      className="form w-100 fv-plugins-bootstrap5 fv-plugins-framework p-10 pt-10"
      noValidate
      id="kt_forgot_password_form"
      onSubmit={formik.handleSubmit}
    >
      <div className="text-center mb-10">
        <h2 className="text-gray-100 fw-bolder mb-12 ">
          {step === 1 ? "Recuperar contraseña" : step === 2 ? "Verificar código" : "Restablecer contraseña"}
        </h2>
        <div className="text-gray-200 fw-semibold fs-4">
          {step === 1 && "Ingresa tu correo para recibir un código de verificación"}
          {step === 2 && `Hemos enviado un código al correo ${email}`}
          {step === 3 && "Ingresa tu nueva contraseña"}
        </div>
      </div>

      {step === 1 && (
        <InputField
          label="Correo electrónico"
          type="email"
          name="email"
          placeholder="usuario@dominio.com"
          formik={formik}
        />
      )}

      {step === 2 && (
        <InputField
          label="Código de verificación"
          type="text"
          name="verificationCode"
          placeholder="1234"
          formik={formik}
        />
      )}

      {step === 3 && (
        <>
          <InputField
            label="Nueva contraseña"
            type="password"
            name="password"
            placeholder="Nueva contraseña"
            formik={formik}
          />
          <InputField
            label="Confirmar contraseña"
            type="password"
            name="confirmPassword"
            placeholder="Confirma tu contraseña"
            formik={formik}
          />
        </>
      )}

      <div className="mt-8">
        <LoadingButton
          loading={loading}
          text={step === 1 ? "Enviar código" : step === 2 ? "Verificar código" : "Actualizar contraseña"}
          loadingText="Procesando..."
          additionalClass="w-100 btn-sm"
        />
      </div>

      <div className="d-flex align-items-center justify-content-center pt-5 flex-column">
        <Link className="text-decoration-underline fs-3" to="/auth/login">
          Volver al inicio de sesión
        </Link>
        {step > 1 && (
          <button
            type="button"
            className="btn btn-link text-decoration-underline fs-3 text-primary"
            onClick={() => setStep((prev) => (prev === 2 ? 1 : 2))}
          >
            {step === 2 ? "Cambiar correo" : "Editar código"}
          </button>
        )}
      </div>
    </form>
  );
}
