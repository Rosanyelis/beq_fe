import { ColumnDef } from '@tanstack/react-table'
import { RolInfoCell } from './RolInfoCell'
import { RolActionsCell } from './RolActionsCell'
import { RolSelectionCell } from './RolSelectionCell'
import { RolCustomHeader } from './RolCustomHeader'
import { RolSelectionHeader } from './RolSelectionHeader'
import { Role } from '../../../../../../../domain/models/security/roleModel'

const rolesColumns: ColumnDef<Role>[] = [
  // {
  //   header: () => <RolSelectionHeader />,
  //   id: 'selection',
  //   cell: (info) => <RolSelectionCell id={info.row.original.Id} />,
  // },
  // {
  //   header: (props) => <RolCustomHeader tableProps={props} title="Roles" />,
  //   id: 'name',
  //   cell: (info) => <RolInfoCell rol={info.row.original} />,
  // },
  // {
  //   header: (props) => (
  //     <RolCustomHeader
  //       tableProps={props}
  //       title="Opciones"
  //       className="text-end"
  //     />
  //   ),
  //   id: 'actions',
  //   cell: (info) => <RolActionsCell id={info.row.original.Id} />,
  // },
]

export { rolesColumns }
