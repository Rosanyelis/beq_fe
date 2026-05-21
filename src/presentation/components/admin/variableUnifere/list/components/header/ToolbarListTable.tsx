import { useNavigate } from "react-router-dom";

// como usar este componente:
// cambia la ruta a la deseada recuerda que la ruta debe implementarse en privateRouter y en el back
// agregar los botoenes con su navegacion
import { useSearchParams } from "react-router-dom";
import { TABLE_OPTIONS } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel";

export const ToolbarListTable = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  // Siempre obtener table_name de la URL, si no está usar el valor por defecto
  const DEFAULT_TABLE = TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model")?.value || TABLE_OPTIONS[TABLE_OPTIONS.length - 1].value;
  const tableName = searchParams.get("table_name") || DEFAULT_TABLE;

  // funcion para navegar a la pagina deseada
  const navigateNewPage = () => {
    // Siempre incluir table_name en la URL
    const url = `/admin/variables-unifere/nuevo-variable-unifere?table_name=${tableName}`;
    navigate(url);
  };

  return (
    <div className="d-flex justify-content-end" data-kt-user-table-toolbar="base">
      {/* botones */}
      <button type="button" className="btn btn-primary" onClick={navigateNewPage}>
        CREAR REGISTRO
      </button>
    </div>
  );
};
