import { FC, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { deleteRole } from "../../../../../../../application/useCases/security/role";
import { useAlertContext } from "../../../../../../../presentation/hooks/shared/useAlertContext";
import { useQueryResponse } from "../../../../../../context/security/role";

type Props = {
  id: ID;
};

const itemClass = "bg-secondary rounded-3";
const btnClass =
  "btn btn-custom btn-icon btn-active-light btn-active-color-primary";
const btnIconClass = "fs-2";

const RolActionsCell: FC<Props> = ({ id }) => {
  const { query } = useQueryResponse();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { notificationService, alertService } = useAlertContext();

  useEffect(() => {
    MenuComponent.reinitialization();
  }, []);

  const navigateEdit = () => {
    navigate(`/seguridad/roles/editar/${id}`);
  };

  const deleteItem = async (id: ID) => {
    const confirmed = await alertService.confirm(
      "¿Seguro de eliminar este rol?"
    );
    if (confirmed) {
      try {
        await deleteRole(id);
        notificationService.success("Rol eliminado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`roles-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`roles-${query}`],
          exact: true,
        });
      } catch (error) {
        alertService.error(
          "Error",
          "Ocurrió un error al intentar eliminar el rol."
        );
      }
    }
  };

  return (
    <>
      <div className="d-flex gap-4 justify-content-end">
        <div className={clsx("app-navbar-item", itemClass)}>
          <div className={btnClass} onClick={navigateEdit}>
            <KTIcon iconName="pencil" className={btnIconClass} />
          </div>
        </div>

        <div className={clsx("app-navbar-item", itemClass)}>
          <div className={btnClass} onClick={() => deleteItem(id)}>
            <KTIcon iconName="trash" className={btnIconClass} />
          </div>
        </div>
      </div>
    </>
  );
};

export { RolActionsCell };
