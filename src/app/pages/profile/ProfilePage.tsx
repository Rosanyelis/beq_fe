import { useState } from "react";
import { useFormik, FormikProvider, Form } from "formik";
import { InputField } from "../../../presentation/components/shared/InputField";
// import { changePassword } from "../../../application/useCases/security/user/changePassword";

const PasswordChangePage = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      oldPassword: "",
      newPassword: "",
    },
    validate: (values) => {
      const errors: { oldPassword?: string; newPassword?: string } = {};
      if (!values.oldPassword) {
        errors.oldPassword = "La contraseña actual es obligatoria";
      }
      if (!values.newPassword) {
        errors.newPassword = "La nueva contraseña es obligatoria";
      }
      return errors;
    },
    onSubmit: async (values) => {
      try {
        // await changePassword(values.oldPassword, values.newPassword);
        setSuccessMessage("Contraseña cambiada exitosamente");
        setErrorMessage(null);
      } catch (error) {
        setErrorMessage(
          "Hubo un error al cambiar la contraseña. Inténtalo nuevamente"
        );
        setSuccessMessage(null);
      }
    },
  });

  return (
    <div>
      <h1>Cambiar Contraseña</h1>

      {errorMessage && <div style={{ color: "red" }}>{errorMessage}</div>}
      {successMessage && <div style={{ color: "green" }}>{successMessage}</div>}

      <FormikProvider value={formik}>
        <Form>
          <InputField
            id="oldPassword"
            name="oldPassword"
            type="password"
            label="Contraseña Actual"
            placeholder="Ingresa tu contraseña actual"
            required
          />

          <InputField
            id="newPassword"
            name="newPassword"
            type="password"
            label="Nueva Contraseña"
            placeholder="Ingresa tu nueva contraseña"
            required
          />

          <div>
            <button className="btn btn-primary" type="submit">
              Cambiar Contraseña
            </button>
          </div>
        </Form>
      </FormikProvider>
    </div>
  );
};

export default PasswordChangePage;
