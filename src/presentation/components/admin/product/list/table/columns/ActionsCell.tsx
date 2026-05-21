// librerias
import { useQueryClient } from "@tanstack/react-query";
import clsx from "clsx";
import { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// componentes
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import { disableById } from "../../../../../../../application/useCases/admin/product/delete";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
// interfaces
import { IListItem } from "../../../../../../../domain/models/admin/product/ModuleModel";
// context
import { managerErrors } from "../../../../../../../../utils/managerErrors";
import { useQueryResponse } from "../../../../../../context/admin/product/QueryResponseProvider";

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
    navigate(`/admin/productos/editar/${item.id}`);
  };

  const disableAndEnableItem = async (id: ID) => {
    const confirmed = await alertService.confirm("¿Seguro de modificar el estado de este producto?");

    if (confirmed) {
      try {
        await disableById({ id });
        notificationService.success("Producto modificado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`product-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`product-${query}`],
          exact: true,
        });
      } catch (error: any) {
        console.error("Error al eliminar el producto seleccionado:", error);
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
