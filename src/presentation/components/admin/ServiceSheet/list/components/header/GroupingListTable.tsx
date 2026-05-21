// librerias
import { useQueryClient } from "@tanstack/react-query";
import { FC } from "react";

// Nota verificar que usamos el contexto correcto
import { useListView } from "../../../../../../context/admin/ServiceSheet/ListViewProvider";
import { useQueryResponse } from "../../../../../../context/admin/ServiceSheet/QueryResponseProvider";

// componentes
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { deleteMultiple } from "../../../../../../../application/useCases/admin/ServiceSheet/delete";
import { managerErrors } from "../../../../../../../../utils/managerErrors";

// Como usar este componente:
// 1 deben cambiar las clave de las keys de los queryKey por las misma que tiene su contexto en el useQueryResponse
// Nota: deben dejar el eliminar como esta o en su defecto si lo amerita deben cambiarlo por el que necesiten
// pero tengan en cuenta que ya este esta configurado para que funcione sin problemas

export const GroupingListTableModule: FC = () => {
  // trae todo los ids selecionado en la tabla
  const { selected, clearSelected } = useListView();

  const queryClient = useQueryClient();
  const { query } = useQueryResponse();
  const { alertService, notificationService } = useAlertContext();

  const handleDeleteSelected = async () => {
    try {
      const confirmed = await alertService.confirm("¿Esta seguro de cambiar el estado de las hojas de servicio seleccionadas?");

      if (confirmed) {
        // Eliminar todas las hojas de servicio seleccionadas
          await deleteMultiple({ ids: selected});

        clearSelected();

        queryClient.invalidateQueries({
          queryKey: [`service_sheet-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`service_sheet-${query}`],
          exact: true,
        });

        notificationService.success("Las hojas de servicio seleccionadas han sido eliminadas.");
      } else {
        notificationService.info("La eliminación fue cancelada.");
      }
    } catch (error) {
      console.error("Error al eliminar las hojas de servicio seleccionadas:", error);
      notificationService.error(managerErrors(error));
    }
  };

  return (
    <div className="d-flex justify-content-end align-items-center">
      <div className="fw-bolder fs-5 me-5">
        <span className="me-2">{selected.length}</span> {selected.length > 1 ? "Seleccionados" : "Seleccionado"}
      </div>

      <button type="button" className="btn btn-danger" onClick={handleDeleteSelected}>
        Borrar {selected.length > 1 ? "seleccionados" : "seleccionado"}
      </button>
    </div>
  );
};
