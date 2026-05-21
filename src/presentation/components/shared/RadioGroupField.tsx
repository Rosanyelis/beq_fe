import { Field } from "formik";
import { FieldInputProps, FormikTouched, FormikErrors, getIn } from "formik";

interface RadioOption {
  id: string;
  label: string;
  value: number;
}

interface RadioGroupFieldProps {
  name: string;
  label: string;
  options: RadioOption[];
  formik?: {
    getFieldProps: (field: string) => FieldInputProps<any>;
    touched: FormikTouched<any>;
    errors: FormikErrors<any>;
  };
  onChange?: (value: number) => void;
  colClass?: string;
  isEdit?: boolean;
}

export const RadioGroupField: React.FC<RadioGroupFieldProps> = ({
  name,
  label,
  options,
  formik,
  onChange,
  colClass = "col-md-6",
  isEdit
}) => {
  const error = getIn(formik?.errors, name);
  const touched = getIn(formik?.touched, name);
  const value = getIn(formik?.getFieldProps(name).value, "");
  return (
    <div className={colClass}>
      <div className="radio-group-column">
        <div>
          <label className="col-form-label text-muted fw-bold fs-4">
            {label}
          </label>
        </div>
        {options.map((option) => (
          <div
            key={option.id}
            className="form-check form-check-inline d-flex justify-content-between align-items-center mb-6 w-150px"
          >
            <label
              htmlFor={option.id}
              className="form-check-label text-muted fw-bold fs-6"
            >
              {option.label}
            </label>
            <Field
              id={option.id}
              className="form-check-input me-2"
              type="radio"
              name={name}
              value={option.value}
              onChange={() => onChange?.(option.value)}
              checked={value === option.value}
              disabled={isEdit}
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "4px",
                border: "2px solid #ced4da",
                backgroundColor: "#fff",
                cursor: "pointer",
                WebkitAppearance: "none",
                MozAppearance: "none",
                appearance: "none",
                position: "relative",
                // Estilo cuando está seleccionado
                ...(value === option.value && {
                  backgroundColor: "#fff",
                  backgroundImage: "linear-gradient(45deg, #3699FF, #3699FF)",
                  backgroundSize: "14px 14px",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  borderColor: "#3699FF",
                }),
              }}
            />
          </div>
        ))}
        {touched && error && <div className="text-danger mt-2">{error}</div>}
      </div>
    </div>
  );
};

