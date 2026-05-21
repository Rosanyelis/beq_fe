import React from 'react'

interface OptionSelectorProps {
  onSelect: (option: string) => void
}

export const OptionSelector: React.FC<OptionSelectorProps> = ({ onSelect }) => {
  return (
    <div className="d-flex flex-wrap justify-content-between gap-2 align-items-center">
      <button
        type="button"
        onClick={() => onSelect('email')}
        className="btn btn-primary col-12 col-sm-5"
        style={{ background: '#00049E' }}
      >
        Email
      </button>
      <button
        type="button"
        onClick={() => onSelect('usuario')}
        className="btn btn-primary col-12 col-sm-5"
        style={{ background: '#00049E' }}
      >
        Usuario
      </button>
    </div>
  )
}
