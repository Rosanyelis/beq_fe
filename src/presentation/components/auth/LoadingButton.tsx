import React from 'react';

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading: boolean;
  text: string;
  loadingText?: string;
  additionalClass?: string;
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  loading,
  text,
  loadingText = 'Espere, por favor...',
  additionalClass = '',
  style = {},
  disabled,
  ...props
}) => (
  <button
    type="submit"
    className={`btn btn-lg btn-primary fw-bolder ${additionalClass}`}
    style={{ background: '#00acff', ...style }}
    disabled={loading || disabled}
    {...props}
  >
    {!loading ? (
      <span className="indicator-label">{text}</span>
    ) : (
      <span className="indicator-progress" style={{ display: 'block' }}>
        {loadingText}
        <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
      </span>
    )}
  </button>
);
