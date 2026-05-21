// librerias
import { useQueryClient } from "@tanstack/react-query";
import { FC, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import clsx from "clsx";
// componentes
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import { disableById } from "../../../../../../../application/useCases/admin/variableUnifere/delete";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
// interfaces
import { IListItem } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel";
// context
import { useQueryResponse } from "../../../../../../context/admin/variableUnifere/QueryResponseProvider";

interface Props {
  item: IListItem;
}

const itemClass = "bg-secondary rounded-3";
const btnClass = "btn btn-custom btn-icon btn-active-light btn-active-color-primary";
const btnIconClass = "fs-2";

export const ActionsCell: FC<Props> = ({ item }) => {
  const { query } = useQueryResponse();
  const { notificationService, alertService } = useAlertContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  // Siempre obtener table_name de la URL, si no está usar el valor por defecto o del item
  const tableName = searchParams.get("table_name") || item.table_name || "admin_type_model";

  useEffect(() => {
    MenuComponent.reinitialization();
  }, []);

  const navigateEdit = () => {
    navigate(`/admin/variables-unifere/editar/${item.id}?table_name=${tableName}`);
  };

  const toggleStatus = async (id: ID) => {
    if (!tableName) {
      notificationService.error("El nombre de tabla es requerido");
      return;
    }

    const confirmed = await alertService.confirm("¿Seguro de modificar el estado de este registro?");

    if (confirmed) {
      try {
        await disableById({ id, table_name: tableName });
        notificationService.success("Registro modificado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`variableUnifere-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`variableUnifere-${query}`],
          exact: true,
        });
      } catch (error) {
        console.error("Error al modificar el estado del registro seleccionado:", error);
        notificationService.error("Ocurrió un error al intentar modificar el estado del registro.");
      }
    }
  };

  return (
    <>
      <div className="d-flex gap-4 justify-content-center align-items-center">
        {true && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div className={btnClass} onClick={navigateEdit} title="Editar">
              <KTIcon iconName="pencil" className={btnIconClass} />
            </div>
          </div>
        )}

        {true && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div className={btnClass} onClick={() => toggleStatus(item.id)} title={item.status ? "Deshabilitar" : "Habilitar"}>
              {item.status ? (
                <KTIcon iconName="trash" className={btnIconClass} />
              ) : (
                <KTIcon iconName="check" className={btnIconClass} />
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
