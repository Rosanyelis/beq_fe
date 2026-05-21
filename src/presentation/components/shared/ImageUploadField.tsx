import React, { useEffect } from 'react'
import { ID, KTIcon, toAbsoluteUrl } from '../../../_metronic/helpers'
import { useFileUpload } from '../../hooks/shared/useFileUpload'

interface ImageUploadFieldProps {
  label: string
  name: string
  id: ID
  imageAttachmentId?: number
  entity: string
  value: string
  onChange: (value: string) => void
  onClear: () => void
  onFileSelected?: any
  isEdit?: boolean
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  name,
  id,
  value,
  entity,
  onChange,
  onClear,
  onFileSelected,
}) => {
  const { uploadFile, uploadState } = useFileUpload()
  const API_URL = import.meta.env.VITE_APP_HOMOLOGACION_API_URL

  const isEdit = Boolean(id)

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files ? event.target.files[0] : null
    if (file) {
      try {
        if (isEdit) {
          const entityUrl = `${API_URL}/${entity}/${id}/attachment-image`

          const response = await uploadFile(entityUrl, file)

          onChange(response.AttachmentUrl)
        } else {
          // Modo creación: Solo vista previa local
          const previewUrl = URL.createObjectURL(file)
          onChange(previewUrl)
          onFileSelected(file) // Guarda el archivo para usarlo después
        }
      } catch (error) {
        console.error('Error al subir la imagen:', error)
      }
    }
  }
  // Limpiar memoria al desmontar
  useEffect(() => {
    return () => {
      if (!isEdit && value.startsWith('blob:')) {
        URL.revokeObjectURL(value)
      }
    }
  }, [value, isEdit])

  return (
    <div className="row mb-6">
      <label className="col-lg-4 col-form-label fw-bold fs-2 text-muted">
        {label}
      </label>
      <div className="col-lg-8 text-center text-lg-start">
        <div
          className="image-input rounded-lg mx-auto"
          data-kt-image-input="true"
        >
          <div
            className="image-input-wrapper w-125px h-125px position-relative"
            style={{
              backgroundImage: `url(${value || toAbsoluteUrl('/media/avatars/blank.png')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Capa invisible para hacer clic en toda la imagen */}
            <label
              htmlFor={`upload-${name}`}
              className="position-absolute w-100 h-100 top-0 start-0 m-0"
              style={{ cursor: 'pointer', zIndex: 1, opacity: 0 }}
            ></label>

            <>
              <button
                type="button"
                className="btn btn-icon btn-active-color-primary w-30px h-30px bg-body shadow position-absolute top-100 start-50 translate-middle rounded-lg"
                onClick={onClear}
                disabled={uploadState.isUploading}
              >
                <KTIcon iconName="abstract-11" className="fs-2" />
              </button>

              <input
                type="file"
                accept="image/png, image/jpg, image/jpeg"
                className="d-none"
                id={`upload-${name}`}
                onChange={handleImageUpload}
                disabled={uploadState.isUploading}
              />

              <label
                htmlFor={`upload-${name}`}
                className="btn btn-icon btn-active-color-primary w-30px h-30px bg-body shadow position-absolute top-100 start-50 translate-middle rounded-lg ms-12"
              >
                <KTIcon iconName="pencil" className="fs-2" />
              </label>
            </>
          </div>
        </div>

        <div className="mt-5 text-muted">
          Archivo permitidos: png, jpg, jpeg.
        </div>
        {uploadState.isUploading && (
          <p className="text-warning">Subiendo imagen...</p>
        )}
        {uploadState.error && (
          <p className="text-danger">{uploadState.error}</p>
        )}
      </div>
    </div>
  )
}

export default ImageUploadField
