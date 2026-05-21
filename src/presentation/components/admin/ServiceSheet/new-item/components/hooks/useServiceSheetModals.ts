import { useState } from "react";

export const useServiceSheetModals = () => {
  const [showModalClient, setShowModalClient] = useState(false);

  return {
    showModalClient,
    setShowModalClient,
  
  };
};

