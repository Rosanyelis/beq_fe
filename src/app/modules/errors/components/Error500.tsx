import { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { toAbsoluteUrl } from '../../../../_metronic/helpers'

const Error500: FC = () => {
  const navigate = useNavigate()

  return (
    <>
      {/* begin::Title */}
      <h1 className='fw-bolder fs-2qx text-gray-900 mb-4'>Error del sistema</h1>
      {/* end::Title */}

      {/* begin::Text */}
      <div className='fw-semibold fs-4 text-gray-500 mb-7'>
        Algo ha ido mal. Vuelva a intentarlo más tarde.
      </div>
      {/* end::Text */}

      {/* begin::Illustration */}
      <div className='mb-11'>
        <img
          src={toAbsoluteUrl('media/auth/500-error.png')}
          className='mw-100 mh-300px theme-light-show'
          alt=''
        />
        <img
          src={toAbsoluteUrl('media/auth/500-error-dark.png')}
          className='mw-100 mh-300px theme-dark-show'
          alt=''
        />
      </div>
      {/* end::Illustration */}

      {/* begin::Link */}
      <div className='mb-0'>
        <button onClick={() => navigate(-2)} className='btn btn-sm btn-primary'>
          Regresar
        </button>
      </div>
      {/* end::Link */}
    </>
  )
}

export { Error500 }
