import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/module/ModuleModel";
import { OrderList, SimpleInfoCell, SelectionHeader, ImageInfoCell, DateCell, ActionsCell,SelectionCell } from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="ImageInfoCell" />,
    id: "key",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="SimpleInfoCell" />,
    accessorKey: "key",
    cell: (info) => <SimpleInfoCell title={info.row.original.name} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="DateCell" />,
    id: "key",
    cell: (info) => <DateCell date={info.row.original.createdAt} />,
  },

  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
