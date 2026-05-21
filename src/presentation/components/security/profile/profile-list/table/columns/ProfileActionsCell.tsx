import { FC, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { deleteProfile } from "../../../../../../../application/useCases/security/profile";
import { useQueryResponse } from "../../../../../../../presentation/context/security/profile";
import { useAlertContext } from "../../../../../../../presentation/hooks/shared/useAlertContext";

type Props = {
  id: ID;
};

const itemClass = "bg-secondary rounded-3";
const btnClass =
  "btn btn-custom btn-icon btn-active-light btn-active-color-primary";
const btnIconClass = "fs-2";

const ProfileActionsCell: FC<Props> = ({ id }) => {
  const { query } = useQueryResponse();
  const queryClient = useQueryClient();
  const { alertService, notificationService } = useAlertContext();

  const navigate = useNavigate();

  useEffect(() => {
    MenuComponent.reinitialization();
  }, []);

  const navigateEdit = () => {
    navigate(`/seguridad/perfiles/editar/${id}`);
  };

  const deleteItem = async (id: ID) => {
    const confirmed = await alertService.confirm(
      "¿Seguro de eliminar este perfil?",
    );
    if (confirmed) {
      try {
        await deleteProfile(id);
        notificationService.success("Perfil eliminado correctamente");

        await queryClient.invalidateQueries({
          queryKey: [`profile-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`profile-${query}`],
          exact: true,
        });
      } catch (error) {
        alertService.error(
          "Error",
          "Ocurrió un error al intentar eliminar el perfil.",
        );
      }
    }
  };

  return (
    <>
      {/* Opciones Homologaciones */}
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

export { ProfileActionsCell };
