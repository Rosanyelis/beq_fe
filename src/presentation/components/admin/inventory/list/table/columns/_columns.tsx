import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/inventory/ModuleModel";
import {StatusCell, OrderList, SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell, SelectionCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="PRODUCTO" />,
    id: "articulo_name",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="CANTIDAD FINAL" />,
    accessorKey: "final_cantidad",
    cell: (info) => <SimpleInfoCell title={info.row.original.final_cantidad.toString()} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="COSTO UNITARIO FINAL" />,
    accessorKey: "final_costo_unitario",
    cell: (info) => <SimpleInfoCell title={"S/ " + info.row.original.final_costo_unitario.toFixed(2) } />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="COSTO TOTAL FINAL" />,
    accessorKey: "final_costo_total",
    cell: (info) => <SimpleInfoCell title={"S/ " + info.row.original.final_costo_total.toFixed(2)} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="MOVIMIENTO" />,
    accessorKey: "inventario_tipo_operacion_name",
    cell: (info) => <SimpleInfoCell title={info.row.original.inventario_tipo_origen_nombre} />,
  },
  // {
  //   header: (props) => <OrderList tableProps={props} title="Estado" />,
  //   accessorKey: "status",
  //   cell: (info) => <StatusCell status={info.row.original.status} />,
  // },
  {
    header: (props) => <OrderList tableProps={props} title="Fecha" />,
    id: "fecha",
    cell: (info) => <DateCell date={info.row.original.fecha} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
