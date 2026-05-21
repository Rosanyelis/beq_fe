import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";
import {StatusCell, OrderList, SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell, SelectionCell, StatusProcessCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="N Hoja" />,
    id: "id",
    accessorKey: "id",
    cell: (info) => <SimpleInfoCell title={info.row.original.id?.toString() || "-"} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Cliente" />,
    id: "client",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Tlf. Cliente" />,
    id: "client_phone",
    cell: (info) => <SimpleInfoCell title={info.row.original.client_phone || "-"} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Equipo/Vehículo" />,
    id: "vehicle",
    cell: (info) => <SimpleInfoCell title={info.row.original.vehicle_serial_code || `ID: ${info.row.original.vehicle_id}`} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Tienda" />,
    id: "store",
    cell: (info) => <SimpleInfoCell title={info.row.original.store_name || `ID: ${info.row.original.store_id}`} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Servicios" />,
    id: "services",
    cell: (info) => <SimpleInfoCell title={`${info.row.original.service_ids?.split(",").length || 0} servicio(s)`} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Estado" />,
    accessorKey: "status",
    cell: (info) => <StatusCell status={info.row.original.status} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Estado De proceso" />,
    accessorKey: "status_process",
    cell: (info) => <StatusProcessCell statusProcess={info.row.original.status_process} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Fecha Creación" />,
    id: "created_date",
    cell: (info) => <DateCell date={info.row.original.created_date} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Fecha Entrega" />,
    id: "delivery_date",
    cell: (info) => {
      if (!info.row.original.delivery_date) return <SimpleInfoCell title="-" />;
      // Si está en formato dd/mm/yyyy, mostrarlo directamente
      if (typeof info.row.original.delivery_date === "string" && /^\d{2}\/\d{2}\/\d{4}$/.test(info.row.original.delivery_date)) {
        return <SimpleInfoCell title={info.row.original.delivery_date} />;
      }
      // Si es una fecha, formatearla
      return <DateCell date={info.row.original.delivery_date} />;
    },
  },
  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
