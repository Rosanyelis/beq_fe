import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate("/admin/proveedores");
  };

  const handleSave = () => {
    // Aquí se implementaría la lógica para guardar el proveedor
    console.log("Guardando proveedor...");
  };

  return (
    <div
      className="d-flex justify-content-end align-items-center my-20 gap-4 px-10"
      data-kt-user-table-toolbar="base"
    >
      <button type="button" className="btn btn-secondary" onClick={handleCancel}>
        Cancelar
      </button>
      <button type="button" className="btn btn-primary" onClick={handleSave}>
        Guardar Proveedor
      </button>
    </div>
  );
};
