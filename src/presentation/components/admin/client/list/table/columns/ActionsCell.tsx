// librerias
import { useQueryClient } from "@tanstack/react-query";
import { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
// componentes
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import { deleteMultiple, disableById, disableVIPById } from "../../../../../../../application/useCases/admin/client/delete";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
// interfaces
import { IListItem } from "../../../../../../../domain/models/admin/client/ModuleModel";
// context
import { useQueryResponse } from "../../../../../../context/admin/client/QueryResponseProvider";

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
    navigate(`/admin/clientes/editar/${item.id}`);
  };

  const disableAndEnableItem = async (id: ID) => {
    const confirmed = await alertService.confirm("¿Seguro de modificar el estado de este cliente?");

    if (confirmed) {
      try {
        await disableById({ id });
        notificationService.success("Cliente modificado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`client-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`client-${query}`],
          exact: true,
        });
      } catch (error) {
        console.error("Error al modificar el estado del cliente seleccionado:", error);
        notificationService.error("Ocurrió un error al intentar modificar el estado del cliente.");
      }
    }
  };
  const disableAndEnableVIP = async (id: ID) => {
    const confirmed = await alertService.confirm("¿Seguro de modificar el estado de VIP de este cliente?");

    if (confirmed) {
      try {
        await disableVIPById({ id });
        notificationService.success("Cliente modificado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`client-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`client-${query}`],
          exact: true,
        });
      } catch (error) {
        console.error("Error al modificar el estado de VIP del cliente seleccionado:", error);
        notificationService.error("Ocurrió un error al intentar modificar el estado de VIP del cliente.");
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
        {true && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div className={btnClass} onClick={() => disableAndEnableVIP(item.id)} title="Modificar VIP">
              {item.is_vip ? (
                <KTIcon iconName="crown" className={btnIconClass } style={{ color: "#FFD700" }}/>
              ) : (
                <KTIcon iconName="crown" className={btnIconClass} />
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
