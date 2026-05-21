import clsx from "clsx";
import { FC } from "react";
import { flexRender, Row } from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import { IListItem } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel";

type Props = {
  row: Row<IListItem>;
};

const CustomRow: FC<Props> = ({ row }) => {
  const navigate = useNavigate();

  const handleRowClick = (e: React.MouseEvent, cellId: string) => {
    // if (cellId === 'actions' || cellId === 'selection') {
    //   return
    // }
    // navigate(`${row.original.Id}/detalles`)
  };

  return (
    <tr>
      {row.getVisibleCells().map((cell) => {
        const isActionOrCheckbox = cell.column.id === "actions" || cell.column.id === "selection";

        return (
          <td
            key={cell.id}
            className={clsx({
              // 'cursor-pointer': !isActionOrCheckbox,
              // '': cell.column.id === 'actions',
            })}
            onClick={(e) => !isActionOrCheckbox && handleRowClick(e, cell.column.id)}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        );
      })}
    </tr>
  );
};

export { CustomRow };
