import clsx from "clsx";
import { FC } from "react";
import { flexRender, Row } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/finance/transaction/ModuleModel";

type Props = {
  row: Row<IListItem>;
};

const CustomRow: FC<Props> = ({ row }) => {
  return (
    <tr>
      {row.getVisibleCells().map((cell) => {
        const isActionOrCheckbox = cell.column.id === "actions" || cell.column.id === "selection";
        return (
          <td
            key={cell.id}
            className={clsx({})}
            onClick={(e) => !isActionOrCheckbox && e.stopPropagation()}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        );
      })}
    </tr>
  );
};

export { CustomRow };

