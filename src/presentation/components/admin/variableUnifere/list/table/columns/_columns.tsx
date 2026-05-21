import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel";
import {StatusCell, OrderList, SimpleInfoCell, SelectionHeader, DateCell, ActionsCell, SelectionCell,ImageInfoCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Nombre" />,
    accessorKey: "name",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Descripción" />,
    accessorKey: "description",
    cell: (info) => <SimpleInfoCell title={info.row.original.description || "-"} />,
  },
  // {
  //   header: (props) => <OrderList tableProps={props} title="Prefijo ID" />,
  //   accessorKey: "prefix_id",
  //   cell: (info) => <SimpleInfoCell title={info.row.original.prefix_id?.toString() || "-"} />,
  // },
  {
    header: (props) => <OrderList tableProps={props} title="Referencia 1" />,
    accessorKey: "ref1",
    cell: (info) => <SimpleInfoCell title={info.row.original.ref1 || "-"} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Referencia 2" />,
    accessorKey: "ref2",
    cell: (info) => <SimpleInfoCell title={info.row.original.ref2 || "-"} />,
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
