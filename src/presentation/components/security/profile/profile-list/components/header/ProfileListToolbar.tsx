import { useNavigate } from "react-router-dom";
import { useListView } from "../../../../../../../presentation/context/security/profile";

const ProfileListToolbar = () => {
  const { setItemIdForUpdate } = useListView();

  const navigate = useNavigate();

  const openAddUserPage = () => {
    setItemIdForUpdate(null);
    navigate("/seguridad/perfiles/nuevo-perfil");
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

export { ProfileListToolbar };
