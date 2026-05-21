import clsx from 'clsx'
import { FC } from 'react'
import { Role } from '../../../../../../../domain/models/security/roleModel'

type Props = {
  rol: Role
}

const RolInfoCell: FC<Props> = ({ rol }) => {
  return null
  // const getInitials = () => {
  //   // const nameInitial = rol.Name ? rol.Name.slice(0, 2).toUpperCase() : ''
  //   // return `${nameInitial}`
  // }

  // return (
  //   <div className="d-flex align-items-center">
  //     <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
  //       <a href="#">
  //         {rol.ImageAttachmentUrl ? (
  //           <div className="symbol-label">
  //             <img
  //               src={`${rol.ImageAttachmentUrl}`}
  //               alt={rol.Name}
  //               className="w-100"
  //             />
  //           </div>
  //         ) : (
  //           <div
  //             className={clsx(
  //               'symbol-label fs-3',
  //               `bg-light-primary`,
  //               `text-primary`
  //             )}
  //           >
  //             {getInitials()}
  //           </div>
  //         )}
  //       </a>
  //     </div>
  //     <div className="d-flex flex-column">
  //       <a href="#" className="text-gray-800 text-hover-primary mb-1">
  //         {rol.Name}
  //       </a>
  //     </div>
  //   </div>
  // )
}

export { RolInfoCell }
