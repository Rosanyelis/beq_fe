import { FC, useMemo } from "react";
import { ID } from "../../../../../../../_metronic/helpers";
import { useListView } from "../../../../../../../presentation/context/security/profile";

type Props = {
  id: ID;
};

const ProfileSelectionCell: FC<Props> = ({ id }) => {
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

export { ProfileSelectionCell };
