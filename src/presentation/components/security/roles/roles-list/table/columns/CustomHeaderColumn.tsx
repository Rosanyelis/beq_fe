import { FC } from 'react'
import { flexRender, Header } from '@tanstack/react-table'
import { Role } from '../../../../../../../domain/models/security/roleModel'

type Props = {
  header: Header<Role, unknown>
}

const CustomHeaderColumn: FC<Props> = ({ header }) => {
  return flexRender(header.column.columnDef.header, header.getContext())
}

export { CustomHeaderColumn }
