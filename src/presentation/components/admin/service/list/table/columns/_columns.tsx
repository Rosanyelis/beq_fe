import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/service/ModuleModel";
import { OrderList, StatusCell,SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell, SelectionCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Servicio" />,
    id: "service",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Precio Servicio" />,
    accessorKey: "price",
    cell: (info) => <SimpleInfoCell title={"S/ " + Number(info.row.original.price).toFixed(2)} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Precio Total" />,
    accessorKey: "total_price",
    cell: (info) => <SimpleInfoCell title={"S/ " + Number(info.row.original.total_price).toFixed(2)} />,
  },
  // {
  //   header: (props) => <OrderList tableProps={props} title="Categoría" />,
  //   accessorKey: "category",
  //   cell: (info) => <SimpleInfoCell title={info.row.original.category} />,
  // },
  {
    header: (props) => <OrderList tableProps={props} title="Duración" />,
    accessorKey: "duration_minutes",
    cell: (info) => <SimpleInfoCell title={info.row.original.duration_minutes + " min"} />,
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
