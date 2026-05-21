import { useQueryClient } from "@tanstack/react-query";
import clsx from "clsx";
import { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import { disableById } from "../../../../../../../application/useCases/finance/debt/disableById";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { IListItem } from "../../../../../../../domain/models/finance/debt/ModuleModel";
import { useQueryResponse } from "../../../../../../context/finance/debt/QueryResponseProvider";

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
    navigate(`/admin/finanzas/deudas/editar/${item.id}`);
  };

  const disableAndEnableItem = async (id: ID) => {
    const confirmed = await alertService.confirm("¿Seguro de eliminar esta deuda?");
    if (confirmed) {
      try {
        await disableById({ id });
        notificationService.success("Deuda eliminada correctamente");
        await queryClient.invalidateQueries({
          queryKey: [`debt-${query}`],
        });
        queryClient.refetchQueries({
          queryKey: [`debt-${query}`],
          exact: true,
        });
      } catch (error) {
        console.error("Error al eliminar la deuda:", error);
        notificationService.error("Ocurrió un error al intentar eliminar la deuda.");
      }
    }
  };

  return (
    <>
      <div className="d-flex gap-4 justify-content-center align-items-center">
        <div className={clsx("app-navbar-item", itemClass)}>
          <div className={btnClass} onClick={navigateEdit} title="Editar">
            <KTIcon iconName="pencil" className={btnIconClass} />
          </div>
        </div>
        <div className={clsx("app-navbar-item", itemClass)}>
          <div className={btnClass} onClick={() => disableAndEnableItem(item.id)} title="Eliminar">
            <KTIcon iconName="trash" className={btnIconClass} />
          </div>
        </div>
      </div>
    </>
  );
};

