interface CheckboxOption {
    label: string;
    value: number;
}

interface CheckboxGroupProps {
    name: string;
    options: CheckboxOption[];
    selectedValue: number;
    onChange: (value: number) => void;
    touched?: boolean;
    error?: string;
    disabled?: boolean;
    className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
    name,
    options,
    selectedValue,
    onChange,
    touched,
    error,
    disabled=false,
    className=""
}) => {
    return (
        <div className={`col-md-6 ${className}`}>
            <div className="d-flex align-items-center justify-content-around">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className="form-check form-check-inline form-check-solid form-check-lg"
                    >
                        <input
                            className="form-check-input"
                            type="checkbox"
                            name={name}
                            value={option.value}
                            checked={selectedValue === option.value}
                            onChange={() => onChange(option.value)}
                            disabled={disabled}
                        />
                        <span className="ps-2 fs-4">{option.label}</span>
                    </label>
                ))}
            </div>
            {touched && error && (
                <div className="text-danger mt-4 text-center">{error}</div>
            )}
        </div>
    );
};
