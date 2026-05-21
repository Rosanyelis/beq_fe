import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/supplier/ModuleModel";
import {StatusCell, OrderList, SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell, SelectionCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Proveedor" />,
    id: "supplier",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Documento" />,
    accessorKey: "document_number",
    cell: (info) => <SimpleInfoCell title={info.row.original.document_number} />,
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
