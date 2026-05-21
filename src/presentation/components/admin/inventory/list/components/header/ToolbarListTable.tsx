import { useNavigate } from "react-router-dom";
import { exportReportRepository } from "../../../../../../../infraestructure/repositories/admin/inventory/ModuleRepository";
import { useQueryRequest } from "../../../../../../context/admin/inventory";
import { useMemo, useState } from "react";
import { stringifyRequestQuery } from "../../../../../../../_metronic/helpers";

// como usar este componente:
// cambia la ruta a la deseada recuerda que la ruta debe implementarse en privateRouter y en el back
// agregar los botoenes con su navegacion
export const ToolbarListTable = () => {
  const navigate = useNavigate();
  const [isloading, setIsloading] = useState(false);
  const { state } = useQueryRequest();
  const [query, setQuery] = useState<string>(stringifyRequestQuery(state));
  const updatedQuery = useMemo(() => stringifyRequestQuery(state), [state]);
// funcion para navegar a la pagina deseada
  const navigateNewPage = () => {
    navigate("/admin/inventarios/nuevo-inventario");
  };
  const exportReport = async () => {
    try {
      setIsloading(true);
      console.log({query:updatedQuery});
      const response = await exportReportRepository({ query:updatedQuery });
  
      // Crear un objeto URL temporal con el archivo recibido
      const url = window.URL.createObjectURL(new Blob([response.data]));
  
      // Crear un enlace de descarga
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "reporte_inventario.xlsx"); // nombre del archivo
      document.body.appendChild(link);
  
      // Simular clic para descargar
      link.click();
  
      // Limpiar
      link.remove();
      window.URL.revokeObjectURL(url);
      setIsloading(false);
    } catch (error) {
      console.error("Error al exportar el reporte:", error);
    }
  };
  
  return (
    <div className="d-flex justify-content-end gap-4" data-kt-user-table-toolbar="base">
      {/* botones */}
      {/* <button type="button" className="btn btn-primary" onClick={navigateNewPage}>CERRAR MES</button> */}
      <button type="button" className="btn btn-primary" onClick={exportReport} disabled={isloading}>
       {isloading ? "CARGANDO..." : "REPORTE DE INVENTARIO"}
      </button>
      <button type="button" className="btn btn-primary" onClick={navigateNewPage} disabled={isloading}>
        CREAR INVENTARIO
      </button>
    </div>
  );
};
