import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();

  const handle = () => {
    navigate("/admin/(NombreDelModulo)");
  };

  return (
    <div
      className="d-flex justify-content-end align-items-center my-20 gap-4 px-10"
      data-kt-user-table-toolbar="base"
    ></div>
  );
};
