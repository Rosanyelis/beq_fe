import { useQueryClient } from "@tanstack/react-query";
import { useListView } from "../../../../../../context/finance/debt/ListViewProvider";
import { useQueryResponse } from "../../../../../../context/finance/debt/QueryResponseProvider";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { disableById } from "../../../../../../../application/useCases/finance/debt/disableById";

export const GroupingListTableModule = () => {
  const { selected, clearSelected } = useListView();
  const { query } = useQueryResponse();
  const { notificationService, alertService } = useAlertContext();
  const queryClient = useQueryClient();

  const deleteSelected = async () => {
    const confirmed = await alertService.confirm("¿Seguro de eliminar los elementos seleccionados?");
    if (confirmed) {
      try {
        for (const id of selected) {
          await disableById({ id });
        }
        notificationService.success("Deudas eliminadas correctamente");
        await queryClient.invalidateQueries({
          queryKey: [`debt-${query}`],
        });
        clearSelected();
      } catch (error) {
        console.error("Error al eliminar las deudas:", error);
        notificationService.error("Ocurrió un error al intentar eliminar las deudas.");
      }
    }
  };

  return (
    <div className="d-flex justify-content-end gap-2">
      <button type="button" className="btn btn-sm btn-light-danger" onClick={deleteSelected}>
        Eliminar seleccionados
      </button>
    </div>
  );
};

