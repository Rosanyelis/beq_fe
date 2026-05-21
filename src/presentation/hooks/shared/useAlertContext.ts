import { useContext } from "react";
import { AlertContext } from "../../context/shared/AlertContext";

export const useAlertContext = () => {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error(
      "useAlertContext debe usarse dentro de AlertContext.Provider",
    );
  }

  return context;
};
