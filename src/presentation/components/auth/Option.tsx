import React from "react";
import { Link } from "react-router-dom";
import { LoadingButton } from "./LoadingButton";
import { InputField } from "./InputField";

interface OptionProps {
  formik: any;
  loading: boolean;
  fieldName: string;
  fieldLabel: string;
  placeholder: string;
}

export const Option: React.FC<OptionProps> = ({
  formik,
  loading,
  fieldName,
  fieldLabel,
  placeholder,
}) => {
  return (
    <>
      <div className="mt-5">
        <InputField
          label={fieldLabel}
          type={fieldName === "email" ? "email" : "text"}
          name={fieldName}
          placeholder={placeholder}
          formik={formik}
        />
      </div>

      <div className="d-flex flex-wrap justify-content-between gap-2 mt-3">
        <LoadingButton
          loading={loading}
          text="Enviar"
          loadingText="Procesando..."
          additionalClass="col-12 col-sm-5"
        />
        <Link to="/auth/login" className="col-12 col-sm-5">
          <button
            type="button"
            className="btn btn-light w-100"
            disabled={formik?.isSubmitting || !formik.isValid}
          >
            Cancelar
          </button>
        </Link>
      </div>
    </>
  );
};
