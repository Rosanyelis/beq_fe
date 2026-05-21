import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
// import { getUserByToken, login } from '../core/_requests'
import { toAbsoluteUrl } from "../../../_metronic/helpers";
import { useAuth } from "../../context/auth/AuthContext";
import { LoadingButton } from "./LoadingButton";

import Swal from "sweetalert2";
import { login } from "../../../application/useCases/auth/login";
import { InputField } from "./InputField";
import OneLoginButton from "./OneLogin/OneLoginButton";
import { initialValues, loginSchema } from "../../../app/components/auth";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const { saveAuth, saveUser } = useAuth();

  const formik = useFormik({
    initialValues,
    validationSchema: loginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLoading(true);
      try {
        const user = await login(values.username, values.password);
        saveAuth(user.Auth);
        saveUser(user);
        window.location.href = "/inicio";
      } catch (error) {
        console.error(error);
        saveAuth(undefined);
        setSubmitting(false);
        setLoading(false);

        Swal.fire({
          icon: "error",
          title: "Error de autenticación",
          text: "Los datos de acceso son incorrectos. Por favor, verifica tu correo y contraseña.",
          confirmButtonText: "Ok, lo tengo",
          confirmButtonColor: "#F8285A",
        });
      }
    },
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    handleResize(); // detecta al montar
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <form
      className="form"
      style={{
        width: "100%",
        height: "100%",
        maxHeight: "500px",
        marginBottom: isMobile ? "80px" : "20px",
      }}
      onSubmit={formik.handleSubmit}
      noValidate
      id="kt_login_signin_form"
    >
      <div className="text-center mt-20">
        <img
          alt="Logo"
          src={toAbsoluteUrl("/media/beq/logoBlanco.png")}
          style={{ height: "70px" }}
          className="app-sidebar-logo-default"
        />
      </div>

      <div className="row justify-content-center g-2 mb-6">
        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
          <h2 className="text-gray-200 text-center mb-4 fs-5">Inicio Sesión</h2>
          {/* <span className="text-muted text-center mb-4 fs-7">Homologaciones</span> */}
          {/* <OneLoginButton /> */}
        </div>
      </div>
{/* 
      <div className="separator separator-content text-gray">
        <span className="text-gray fw-semibold fs-7">O</span>
      </div> */}

      <div className="wrap-login">
        <div className="cont-login">
          <InputField label="Usuario" type="text" name="username" placeholder="Ingresa tu correo" formik={formik} />
        </div>
        <div className="cont-login">
          <InputField
            label="Contraseña"
            type="password"
            name="password"
            placeholder="Ingresa tu contraseña"
            formik={formik}
          />
        </div>
      </div>

      <div className="d-flex flex-stack flex-wrap gap-2 fs-base fw-semibold mb-6">
        <div />
        <Link to="/auth/forgot-password" className="link-primary fs-sm">
          ¿Ha olvidado su contraseña?
        </Link>
      </div>

      <LoadingButton
        loading={loading}
        text="Iniciar Sesión"
        loadingText="Procesando..."
        additionalClass="w-100 btn-sm"
      />

      {/* <div className='text-gray-500 text-center fw-semibold fs-6'>
        ¿Aún no es miembro?{' '}
        <Link to='/auth/registration' className='link-primary'>
          Regístrate
        </Link>
      </div> */}
    </form>
  );
}
