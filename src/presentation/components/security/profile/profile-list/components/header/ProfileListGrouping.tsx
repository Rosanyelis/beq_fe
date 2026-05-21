import { useQueryClient } from "@tanstack/react-query";
import {
  useListView,
  useQueryResponse,
} from "../../../../../../../presentation/context/security/profile";
import { deleteSelectedProfiles } from "../../../../../../../application/useCases/security/profile";
import { useAlertContext } from "../../../../../../../presentation/hooks/shared/useAlertContext";

const ProfileListGrouping = () => {
  const { selected, clearSelected } = useListView();
  const queryClient = useQueryClient();
  const { query } = useQueryResponse();
  const { alertService, notificationService } = useAlertContext();

  const handleDeleteSelected = async () => {
    try {
      const confirmed = await alertService.confirm(
        "¿Seguro de eliminar este perfil?",
      );

      if (confirmed) {
        await deleteSelectedProfiles(selected);

        clearSelected();

        queryClient.invalidateQueries({
          queryKey: [`profile-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`profile-${query}`],
          exact: true,
        });

        notificationService.success(
          "Perfiles seleccionados han sido eliminados correctamente",
        );
      }
    } catch (error) {
      console.error("Error al eliminar los perfiles seleccionados:", error);
      notificationService.error("Ocurrió un error al eliminar los perfiles");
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

export { ProfileListGrouping };
