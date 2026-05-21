import React from 'react';

interface ToggleSwitchProps {
    isChecked: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
}

const ToggleSwitchReverse: React.FC<ToggleSwitchProps> = ({ isChecked, onChange, label = 'Activo' }) => {
    return (
        <div>
            <div className="menu-item px-3">
                <div className="menu-content px-3">
                    <label className="d-flex flex-nowrap form-check  form-switch form-check-custom form-check-solid d-flex align-items-center sm:flex-wrap">
                        <span className="form-check-label text-muted fs-4 me-3 fw-semibold">{label}</span>
                        <input
                            className="form-check-input w-70px h-30px"
                            type="checkbox"
                            checked={isChecked}
                            onChange={onChange}
                        />
                        
                    </label>
                </div>
            </div>
        </div>
    );
};

export default ToggleSwitchReverse;
