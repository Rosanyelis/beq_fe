import clsx from "clsx";
import { FC, useMemo } from "react";
import { HeaderContext } from "@tanstack/react-table";
import { initialQueryState } from "../../../../../../../_metronic/helpers";
import { IListItem } from "../../../../../../../domain/models/finance/transaction/ModuleModel";
import { useQueryRequest } from "../../../../../../context/finance/transaction/QueryRequestProvider";

type Props = {
  className?: string;
  title?: string;
  tableProps: HeaderContext<IListItem, unknown>;
};

export const OrderList: FC<Props> = ({ className, title, tableProps }) => {
  const id = tableProps.column.id;
  const fixedId = id.replace("_", ".");
  const { state, updateState } = useQueryRequest();

  const isSelectedForSorting = useMemo(() => {
    return state.sort && state.sort === fixedId;
  }, [state, fixedId]);
  const order: "asc" | "desc" | undefined = useMemo(() => state.order, [state]);

  const sortColumn = () => {
    if (fixedId === "actions" || fixedId === "selection") {
      return;
    }

    if (!isSelectedForSorting) {
      updateState({ sort: fixedId, order: "asc", ...initialQueryState });
      return;
    }

    if (isSelectedForSorting && order !== undefined) {
      if (order === "asc") {
        updateState({ sort: fixedId, order: "desc", ...initialQueryState });
        return;
      }
      updateState({ sort: undefined, order: undefined, ...initialQueryState });
    }
  };

  return (
    <td
      className={clsx(className, isSelectedForSorting && order !== undefined && `table-sort-${order}`)}
      style={{ cursor: "pointer" }}
      onClick={sortColumn}
    >
      {title}
    </td>
  );
};

