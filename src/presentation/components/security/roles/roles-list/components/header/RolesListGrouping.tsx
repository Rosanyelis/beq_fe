import { useQueryClient } from "@tanstack/react-query";
import { useAlertContext } from "../../../../../../../presentation/hooks/shared/useAlertContext";
import {
  useListView,
  useQueryResponse,
} from "../../../../../../context/security/role";
// import { deleteSelectedUsers } from "../../../../../../../application/useCases/security/user(nova)";

const RolesListGrouping = () => {
  const { selected, clearSelected } = useListView();
  const queryClient = useQueryClient();
  const { query } = useQueryResponse();
  const { notificationService, alertService } = useAlertContext();

  const handleDeleteSelected = async () => {
    try {
      const confirmed = await alertService.confirm(
        "¿Seguro de eliminar este rol?"
      );
      if (confirmed) {
        // await deleteSelectedUsers(selected);

        clearSelected();

        queryClient.invalidateQueries({
          queryKey: [`roles-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`roles-${query}`],
          exact: true,
        });

        notificationService.success(
          "Roles seleccionados han sido eliminados correctamente"
        );
      } else {
        notificationService.info("La eliminación fue cancelada.");
      }
    } catch (error) {
      console.error("Error al eliminar los roles seleccionados:", error);
      notificationService.error("Ocurrió un error al eliminar los roles");
    }
  };

  return (
    <div className="d-flex justify-content-end align-items-center">
      <div className="fw-bolder fs-5 me-5">
        <span className="me-2">{selected.length}</span> Seleccionado
      </div>

      <button
        type="button"
        className="btn btn-danger"
        onClick={handleDeleteSelected}
      >
        Borrar seleccionado
      </button>
    </div>
  );
};

export { RolesListGrouping };
