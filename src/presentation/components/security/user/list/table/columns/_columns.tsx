import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/security/user/userModel";
import { OrderList, SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell,SelectionCell } from "./index";
import { StatusCell } from "./StatusCell";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="USUARIO" />,
    id: "u.name",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="EMAIL" />,
    accessorKey: "u.email",
    cell: (info) => <SimpleInfoCell title={info.row.original.email} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="TELEFONO" />,
    accessorKey: "u.phone_number",
    cell: (info) => <SimpleInfoCell title={info.row.original.phone_number} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="roleIds" />,
    accessorKey: "r.id",
    cell: (info) => <SimpleInfoCell title={info.row.original.role_name} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="DIRECCION" />,
    accessorKey: "u.direction",
    cell: (info) => <SimpleInfoCell title={info.row.original.direction} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="ESTADO" />,
    accessorKey: "u.status",
    cell: (info) => <StatusCell status={info.row.original.status} />,
  },
  // {
  //   header: (props) => <OrderList tableProps={props} title="DateCell" />,
  //   id: "key",
  //   cell: (info) => <DateCell date={info.row.original.createdAt} />,
  // },

  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
