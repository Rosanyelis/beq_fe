// librerias
import { useQueryClient } from "@tanstack/react-query";
import { FC, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
// componentes
import { MenuComponent } from "../../../../../../../_metronic/assets/ts/components";
import { ID, KTIcon } from "../../../../../../../_metronic/helpers";
import { disableById } from "../../../../../../../application/useCases/admin/ServiceSheet/delete";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { PDFPreviewModal } from "./PDFPreviewModal";
import { ChatModal } from "./ChatModal";
// interfaces
import { IListItem } from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";
// context
import { useQueryResponse } from "../../../../../../context/admin/ServiceSheet/QueryResponseProvider";
import { managerErrors } from "../../../../../../../../utils/managerErrors";

interface Props {
  item: IListItem;
}

const itemClass = "bg-secondary rounded-3";
const btnClass =
  "btn btn-custom btn-icon btn-active-light btn-active-color-primary";
const btnIconClass = "fs-2";

export const ActionsCell: FC<Props> = ({ item }) => {
  const { query, refetch } = useQueryResponse();
  const { notificationService, alertService } = useAlertContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);

  useEffect(() => {
    MenuComponent.reinitialization();
  }, []);

  const navigateEdit = () => {
    navigate(`/admin/hojas-servicio/editar/${item.id}`);
  };

  const handleDelete = async (id: ID) => {
    const confirmed = await alertService.confirm(
      "¿Está seguro de cambiar el estado de esta hoja de servicio?"
    );

    if (confirmed) {
      try {
        await disableById({ id });
        notificationService.success(
          "Hoja de servicio modificada correctamente"
        );

        await queryClient.invalidateQueries({
          queryKey: [`service_sheet-${query}`],
        });

        queryClient.refetchQueries({
          queryKey: [`service_sheet-${query}`],
          exact: true,
        });
      } catch (error) {
        console.error(
          "Error al cambiar el estado de la hoja de servicio:",
          error
        );
        notificationService.error(managerErrors(error));
      }
    }
  };

  const handleViewReport = (id: ID) => {
    setShowPDFModal(true);
  };

  return (
    <>
      <div className="d-flex gap-4 justify-content-center align-items-center">
        {!item.url_file && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div className={btnClass} onClick={navigateEdit} title="Editar">
              <KTIcon iconName="pencil" className={btnIconClass} />
            </div>
          </div>
        )}

        {true && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div
              className={btnClass}
              onClick={() => handleViewReport(item.id)}
              title="Ver Reporte PDF"
            >
              <KTIcon iconName="file-down" className={btnIconClass} />
            </div>
          </div>
        )}

        {/* Botón de envío por chat - solo si tiene link del PDF */}
        {item.url_file && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div
              className={btnClass}
              onClick={() => setShowChatModal(true)}
              title="Enviar PDF por Chat"
            >
              <KTIcon iconName="message-text" className={btnIconClass} />
            </div>
          </div>
        )}

        {true && (
          <div className={clsx("app-navbar-item", itemClass)}>
            <div
              className={btnClass}
              onClick={() => handleDelete(item.id)}
              title="Eliminar"
            >
              {item.status ? (
                <KTIcon iconName="trash" className={btnIconClass} />
              ) : (
                <KTIcon iconName="check" className={btnIconClass} />
              )}
            </div>
          </div>
        )}
      </div>

      <PDFPreviewModal
        show={showPDFModal}
        onClose={() => setShowPDFModal(false)}
        serviceSheetId={showPDFModal ? item.id : null}
        clientName={item.client_name}
        clientLastnames={item.client_lastnames}
        clientDocumentNumber={item.client_document_number}
        // vehicleSerialCode={item.vehicle_serial_code}
        urlFile={item.url_file}
      />

      <ChatModal
        show={showChatModal}
        onClose={() => setShowChatModal(false)}
        pdfLink={item.url_file}
      />
    </>
  );
};
