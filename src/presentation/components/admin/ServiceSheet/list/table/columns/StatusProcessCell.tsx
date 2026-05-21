import { FC } from "react";

type Props = {
  statusProcess?: string | null;
};

export const StatusProcessCell: FC<Props> = ({ statusProcess }) => {
  if (!statusProcess) {
    return (
      <div className="d-flex justify-content-center">
        <div className="badge fs-7 badge-light-secondary fw-bolder" style={{ padding: "7px" }}>
          Sin estado
        </div>
      </div>
    );
  }

  // Mapeo de estados con colores iguales a ServiceSheetsByState
  const getBadgeClass = (status: string) => {
    const statusLower = status.toLowerCase();
    
    // REGISTRADO -> info
    if (statusLower.includes("registrado")) {
      return "badge-light-info";
    }
    
    // FIRMADO -> success
    if (statusLower.includes("firmado")) {
      return "badge-light-success";
    }
    
    // ASIGNADO -> primary
    if (statusLower.includes("asignado")) {
      return "badge-light-primary";
    }
    
    // EN PROCESO -> warning
    if (statusLower.includes("en proceso") || statusLower.includes("procesando")) {
      return "badge-light-warning";
    }
    
    // ATRASADO -> danger
    if (statusLower.includes("atrasado")) {
      return "badge-light-danger";
    }
    
    // OBSERVADO -> danger
    if (statusLower.includes("observado")) {
      return "badge-light-danger";
    }
    
    // POR RECOGER -> primary
    if (statusLower.includes("por recoger") || statusLower.includes("recoger")) {
      return "badge-light-primary";
    }
    
    // FINALIZADO -> success
    if (statusLower.includes("finalizado") || statusLower.includes("completado")) {
      return "badge-light-success";
    }
    
    // Estados adicionales para compatibilidad
    if (statusLower.includes("pendiente")) {
      return "badge-light-warning";
    }
    
    if (statusLower.includes("error") || statusLower.includes("fallido")) {
      return "badge-light-danger";
    }
    
    // Por defecto -> info
    return "badge-light-info";
  };

  return (
    <div className="d-flex justify-content-center">
      <div className={`badge fs-7 ${getBadgeClass(statusProcess)} fw-bolder`} style={{ padding: "7px" }}>
        {statusProcess}
      </div>
    </div>
  );
};

