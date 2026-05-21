import { useListView } from "../../../../../../context/security/role";
import { RolesListToolbar } from "./RolListToolbar";
import { RolesListGrouping } from "./RolesListGrouping";
import { RolesListSearchComponent } from "./RolesListSearchComponent";

const UsersListHeader = () => {
  const { selected } = useListView();

  return (
    <div className="card-header border-0 pt-6">
      <RolesListSearchComponent />
      <div className="card-toolbar gap-4">
        {selected.length > 0 && <RolesListGrouping />}
        <RolesListToolbar />
      </div>
    </div>
  );
};

export { UsersListHeader };
