import React from "react";
import { FormikProps } from "formik";

interface FormFooterProps {
  isEdit?: boolean;
  handleCancel: () => void;
  loading: boolean;
  formik: FormikProps<any>;
  isModal?: boolean;
}

const FormFooter: React.FC<FormFooterProps> = ({
  isEdit,
  handleCancel,
  loading,
  formik,
  isModal = false,
}) => {
  const handleSubmitClick = async () => {

    const errors = await formik.validateForm();

    if (Object.keys(errors).length > 0) {
      formik.setTouched(
        Object.keys(errors).reduce((acc: Record<string, boolean>, key) => {
          acc[key] = true;
          return acc;
        }, {}),
        true
      );
      return;
    }

    await formik.submitForm();
  };

  return (
    <div className="card-footer d-flex flex-wrap gap-3 justify-content-end py-6 px-9 border-bottom-0">
        {!isModal && <button
          type="button"
          className="btn btn-secondary"
          onClick={handleCancel}
        >
          Cancelar
        </button>}

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleSubmitClick}
        disabled={formik?.isSubmitting || loading}
      >
        {formik?.isSubmitting
          ? "Guardando..."
          : isEdit
          ? "Guardar Cambios"
          : "Guardar"}
      </button>
    </div>
  );
};

export default FormFooter;
