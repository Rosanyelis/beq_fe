import { useState } from "react";
import { getSelectedStoreId } from "../../../../../../../app/components/StoreSelector";

interface SelectOption {
  value: number | string | null;
  name: string;
}

const getInitialStoreId = (): number => {
  const savedStoreId = getSelectedStoreId();
  if (savedStoreId) {
    const storeIdNumber = Number(savedStoreId);
    return isNaN(storeIdNumber) ? 0 : storeIdNumber;
  }
  return 0;
};

export const useServiceSheetState = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [client_id, setClientId] = useState<SelectOption>({
    value: 0,
    name: "",
  });


  return {
    selectedServices,
    setSelectedServices,
    selectedProducts,
    setSelectedProducts,
    client_id,
    setClientId,
    getInitialStoreId,
  };
};
