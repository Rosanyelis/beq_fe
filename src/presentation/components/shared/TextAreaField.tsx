import clsx from 'clsx';
import { FieldInputProps, FormikTouched, FormikErrors, getIn } from 'formik';

interface TextAreaFieldProps {
    id: string;
    name: string;
    label: string;
    placeholder?: string;
    formik?: {
        getFieldProps: (field: string) => FieldInputProps<any>;
        touched: FormikTouched<any>;
        errors: FormikErrors<any>;
    };
    required?: boolean;
    colClass?: string;
    height?: string;
}

export const TextAreaField: React.FC<TextAreaFieldProps> = ({
    id,
    name,
    label,
    placeholder,
    formik,
    required = false,
    height = "200px",
    colClass
}) => {
    const error = getIn(formik?.errors, name);
    const touched = getIn(formik?.touched, name);
    const isErrorString = typeof error === 'string';

    return (
        <div className={colClass}>
            <div className="form-floating mb-4">
                <textarea
                    id={id}
                    placeholder={placeholder}
                    {...(formik ? formik.getFieldProps(name) : {})}
                    className={clsx(
                        'form-control form-control-lg form-control-solid resize-none',
                        { 'is-invalid': touched && isErrorString },
                        { 'is-valid': touched && !error }
                    )}
                    style={{ height }}
                />
                <label htmlFor={id} className="col-form-label text-muted fw-bold fs-6 override-background">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
                {touched && isErrorString && (
                    <div className="text-danger ms-5 mt-2">{error}</div>
                )}
            </div>
        </div>
    );
};
