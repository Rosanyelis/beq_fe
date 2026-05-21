import { useEffect } from "react";

interface UseServiceSheetRefetchProps {
  showModalClient: boolean;
  refetchClients: () => void;
}

export const useServiceSheetRefetch = ({
  showModalClient,
  refetchClients,
}: UseServiceSheetRefetchProps) => {
  useEffect(() => {
    // Cuando se cierre el modal (es decir, showModalClient pasa de true a false)
    if (!showModalClient) {
      refetchClients();
    }
  
  }, [showModalClient,refetchClients]);
};

