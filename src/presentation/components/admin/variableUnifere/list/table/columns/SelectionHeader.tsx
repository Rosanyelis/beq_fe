import { FC } from "react";
// revisar que estes usando el context correcto
import { useListView } from "../../../../../../context/admin/variableUnifere/ListViewProvider";

export const SelectionHeader: FC = () => {
  const { isAllSelected, onSelectAll } = useListView();
  return (
    <th className="w-10px pe-2">
      <div className="form-check form-check-lg form-check-custom form-check-solid me me-3">
        <input
          className="form-check-input"
          type="checkbox"
          data-kt-check={isAllSelected}
          data-kt-check-target="#kt_table_users .form-check-input"
          checked={isAllSelected}
          onChange={onSelectAll}
        />
      </div>
    </th>
  );
};

