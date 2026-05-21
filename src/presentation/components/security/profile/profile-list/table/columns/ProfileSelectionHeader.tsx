import { FC } from "react";
import { useListView } from "../../../../../../../presentation/context/security/profile";

const ProfileSelectionHeader: FC = () => {
  const { isAllSelected, onSelectAll } = useListView();
  return (
    <th className="w-10px pe-2">
      <div className="form-check form-check-lg form-check-custom form-check-solid me-3">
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

export { ProfileSelectionHeader };
