import { useListView } from "../../../../../../../presentation/context/security/profile";
import { ProfileListToolbar } from "./ProfileListToolbar";
import { ProfileListGrouping } from "./ProfileListGrouping";
import { UsersListSearchComponent } from "./ProfileListSearchComponent";

const ProfileListHeader = () => {
  const { selected } = useListView();

  return (
    <div className="card-header border-0 pt-6">
      <UsersListSearchComponent />
      {/* begin::Card toolbar */}
      <div className="card-toolbar gap-4">
        {/* begin::Group actions */}
        {selected.length > 0 && <ProfileListGrouping />}
        <ProfileListToolbar />
        {/* end::Group actions */}
      </div>
      {/* end::Card toolbar */}
    </div>
  );
};

export { ProfileListHeader };

