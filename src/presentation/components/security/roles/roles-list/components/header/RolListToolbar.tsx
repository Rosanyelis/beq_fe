import { useNavigate } from "react-router-dom";
import { useListView } from "../../../../../../context/security/role";

const RolesListToolbar = () => {
  const { setItemIdForUpdate } = useListView();

  const navigate = useNavigate();

  const openAddUserPage = () => {
    setItemIdForUpdate(null);
    navigate("/seguridad/roles/nuevo-rol");
  };

  return (
    <div
      className="d-flex justify-content-end"
      data-kt-user-table-toolbar="base"
    >
      <button
        type="button"
        className="btn btn-primary"
        onClick={openAddUserPage}
      >
        Nuevo
      </button>
    </div>
  );
};

export { RolesListToolbar };
