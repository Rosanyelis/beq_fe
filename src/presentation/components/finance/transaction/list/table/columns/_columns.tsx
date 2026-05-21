import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/finance/transaction/ModuleModel";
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
    header: (props) => <OrderList tableProps={props} title="Tipo" />,
    accessorKey: "type",
    cell: (info) => <SimpleInfoCell title={info.row.original.type} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Categoría" />,
    accessorKey: "category",
    cell: (info) => <SimpleInfoCell title={info.row.original.category} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Monto" />,
    accessorKey: "amount",
    cell: (info) => {
      const amount = info.row.original.amount;
      const amountNumber = typeof amount === "string" ? parseFloat(amount) : (amount || 0);
      const formattedAmount = isNaN(amountNumber) ? "0.00" : amountNumber.toFixed(2);
      return <SimpleInfoCell title={`S/ ${formattedAmount}`} />;
    },
  },
  {
    header: (props) => <OrderList tableProps={props} title="Fecha" />,
    id: "date",
    cell: (info) => <DateCell date={info.row.original.date} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Descripción" />,
    accessorKey: "description",
    cell: (info) => <SimpleInfoCell title={info.row.original.description} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];

