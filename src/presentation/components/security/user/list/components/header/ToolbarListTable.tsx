import { useNavigate } from "react-router-dom";

// como usar este componente:
// cambia la ruta a la deseada recuerda que la ruta debe implementarse en privateRouter y en el back
// agregar los botoenes con su navegacion
export const ToolbarListTable = () => {
  const navigate = useNavigate();

  // funcion para navegar a la pagina deseada
  const navigateNewPage = () => {
    navigate("/seguridad/usuarios/nuevo-usuario");
  };

  return (
    <div className="d-flex justify-content-end" data-kt-user-table-toolbar="base">
      {/* botones */}
      <button type="button" className="btn btn-primary" onClick={navigateNewPage}>
        CREAR USUARIO
      </button>
    </div>
  );
};
