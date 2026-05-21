import { useMemo } from "react";
import { ID } from "../../../../../../../_metronic/helpers";
// revisar que estes usando el context correcto
import { useListView } from "../../../../../../context/admin/variableUnifere/ListViewProvider";
interface Props {
  id: ID;
}

export const SelectionCell = ({ id }: Props) => {
  const { selected, onSelect } = useListView();
  const isSelected = useMemo(() => selected.includes(id), [id, selected]);
  return (
    <div className="form-check form-check-custom form-check-lg form-check-solid">
      <input
        className="form-check-input"
        type="checkbox"
        data-kt-check={isSelected}
        data-kt-check-target="#kt_table_users .form-check-input"
        checked={isSelected}
        onChange={() => onSelect(id)}
      />
    </div>
  );
};
