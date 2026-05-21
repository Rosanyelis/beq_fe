// librerias
import { useQueryClient } from "@tanstack/react-query";
import { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
// componentes
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import { deleteMultiple, disableById } from "../../../../../../../application/useCases/admin/equipment/delete";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
// interfaces
import { IListItem } from "../../../../../../../domain/models/admin/equipment/ModuleModel";
// context
import { useQueryResponse } from "../../../../../../context/admin/equipment/QueryResponseProvider";
import { managerErrors } from "../../../../../../../../utils/managerErrors";
import { AxiosError } from "axios";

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

  useEffect(() => {
    MenuComponent.reinitialization();
  }, []);

  const navigateEdit = () => {
    navigate(`/admin/equipos/editar/${item.id}`);
  };

  const disableAndEnableItem = async (id: ID) => {
    const confirmed = await alertService.confirm("¿Seguro de modificar el estado de este equipo?");

    if (confirmed) {
      try {
        await disableById({ id });
        notificationService.success("Equipo modificado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`equipment-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`equipment-${query}`],
          exact: true,
        });
      } catch (error: AxiosError | Error | unknown) {
        console.error("Error al modificar el estado del equipo seleccionado:", error);
        notificationService.error(managerErrors(error));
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
            <div className={btnClass} onClick={() => disableAndEnableItem(item.id)} title="Eliminar">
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
