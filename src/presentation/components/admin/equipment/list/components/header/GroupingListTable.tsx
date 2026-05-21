import { useQueryClient } from "@tanstack/react-query";
import { FC } from "react";
import { useListView } from "../../../../../../context/admin/equipment/ListViewProvider";
import { useQueryResponse } from "../../../../../../context/admin/equipment/QueryResponseProvider";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { managerErrors } from "../../../../../../../../utils/managerErrors";
import { deleteMultiple } from "../../../../../../../application/useCases/admin/equipment/delete";
export const GroupingListTableModule: FC = () => {
  const { selected, clearSelected } = useListView();
  const queryClient = useQueryClient();
  const { query } = useQueryResponse();
  const { alertService, notificationService } = useAlertContext();

  const handleDeleteSelected = async () => {
    try {
      const confirmed = await alertService.confirm("¿Esta seguro de eliminar?");
      if (confirmed) {
        await deleteMultiple({ ids: selected });
        clearSelected();
        queryClient.invalidateQueries({ queryKey: [`equipment-${query}`] });
        queryClient.refetchQueries({ queryKey: [`equipment-${query}`], exact: true });
        notificationService.success("Los equipos seleccionados han sido deshabilitados.");
      } else {
        notificationService.info("La acción fue cancelada.");
      }
    } catch (error) {
      notificationService.error(managerErrors(error));
    }
  };

  return (
    <div className="d-flex justify-content-end align-items-center">
      <div className="fw-bolder fs-5 me-5">
        <span className="me-2">{selected.length}</span> {selected.length > 1 ? "Seleccionados" : "Seleccionado"}
      </div>
      <button type="button" className="btn btn-danger" onClick={handleDeleteSelected}>
        Deshabilitar {selected.length > 1 ? "seleccionados" : "seleccionado"}
      </button>
    </div>
  );
};


