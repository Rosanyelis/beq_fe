import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/client/ModuleModel";
import {StatusCell, OrderList, SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell, SelectionCell, StatusVIPCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Cliente" />,
    id: "client",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="VIP" />,
    accessorKey: "is_vip",
    cell: (info) => <StatusVIPCell status={info.row.original.is_vip } />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Email" />,
    accessorKey: "email",
    cell: (info) => <SimpleInfoCell title={info.row.original.email} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Teléfono" />,
    accessorKey: "phone",
    cell: (info) => <SimpleInfoCell title={info.row.original.phone} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Estado" />,
    accessorKey: "status",
    cell: (info) => <StatusCell status={info.row.original.status} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Fecha Creación" />,
    id: "created_date",
    cell: (info) => <DateCell date={info.row.original.created_date} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
