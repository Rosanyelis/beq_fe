import React from 'react';

interface ToggleSwitchProps {
    isChecked: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    disabled?: boolean;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isChecked, onChange, label = 'Activo' , disabled=false}) => {
    return (
        <div>
            <div className="menu-item px-3">
                <div className="menu-content px-3">
                    <label className="form-check form-switch form-check-custom form-check-solid d-flex align-items-center">
                        <input
                            className="form-check-input w-70px h-30px"
                            type="checkbox"
                            checked={isChecked}
                            onChange={onChange}
                            disabled={disabled}
                        />
                        <span className="form-check-label text-muted fs-4 me-3">{label}</span>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default ToggleSwitch;
