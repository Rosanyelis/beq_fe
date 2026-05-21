import { FC } from "react";
import { flexRender, Header } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel";

type Props = {
  header: Header<IListItem, unknown>;
};

const CustomHeaderColumn: FC<Props> = ({ header }) => {
  return flexRender(header.column.columnDef.header, header.getContext());
};

export { CustomHeaderColumn };
