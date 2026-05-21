import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/finance/fund/ModuleModel";
import {
  OrderList,
  SimpleInfoCell,
  SelectionHeader,
  DateCell,
  ActionsCell,
  SelectionCell,
} from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Nombre" />,
    accessorKey: "name",
    cell: (info) => <SimpleInfoCell title={info.row.original.name} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Descripción" />,
    accessorKey: "description",
    cell: (info) => <SimpleInfoCell title={info.row.original.description} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Monto Inicial" />,
    accessorKey: "initial_amount",
    cell: (info) => {
      const amount = info.row.original.initial_amount;
      const amountNumber = typeof amount === "string" ? parseFloat(amount) : (amount || 0);
      const formattedAmount = isNaN(amountNumber) ? "0.00" : amountNumber.toFixed(2);
      return <SimpleInfoCell title={`S/ ${formattedAmount}`} />;
    },
  },
  {
    header: (props) => <OrderList tableProps={props} title="Monto Actual" />,
    accessorKey: "current_amount",
    cell: (info) => {
      const amount = info.row.original.current_amount;
      const amountNumber = typeof amount === "string" ? parseFloat(amount) : (amount || 0);
      const formattedAmount = isNaN(amountNumber) ? "0.00" : amountNumber.toFixed(2);
      return <SimpleInfoCell title={`S/ ${formattedAmount}`} />;
    },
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

