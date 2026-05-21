import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/equipment/ModuleModel";
import {
  ActionsCell,
  ImageInfoCell,
  OrderList,
  SelectionCell,
  SelectionHeader,
  SimpleInfoCell,
  StatusCell
} from "./index";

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
    header: (props) => <OrderList tableProps={props} title="Código de Cliente" />,
    accessorKey: "code_cliente_equipment",
    cell: (info) => <SimpleInfoCell title={info.row.original.code_client_equipment} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Marca" />,
    accessorKey: "brand_name",
    cell: (info) => <SimpleInfoCell title={info.row.original.brand_name} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Modelo" />,
    accessorKey: "model_name",
    cell: (info) => <SimpleInfoCell title={info.row.original.model_name} />,
  },

  {
    header: (props) => <OrderList tableProps={props} title="Tipo de Equipo" />,
    accessorKey: "equipment_type_name",
    cell: (info) => <SimpleInfoCell title={info.row.original.equipment_name} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Código de Serie" />,
    accessorKey: "serial_code",
    cell: (info) => <SimpleInfoCell title={info.row.original.serial_code} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Estado" />,
    accessorKey: "status",
    cell: (info) => <StatusCell status={info.row.original.status} />,
  },

  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
