import { useQuery } from "@tanstack/react-query";
import { getAll as getAllClients } from "../../../../../../../application/useCases/admin/client/getAll";
import { getById } from "../../../../../../../application/useCases/admin/ServiceSheet/getById";
import { getAllByServiceSheet as getAllByServiceSheetServices } from "../../../../../../../application/useCases/admin/service/gatAllByServiceShet";
import { getAllByServiceSheet as getAllByServiceSheetProducts } from "../../../../../../../application/useCases/admin/product/getAllByServiceSheet";

interface UseServiceSheetQueriesProps {
  id?: string;
  clientId: number | string;
  entityClientId?: number;
}

export const useServiceSheetQueries = ({ id }: UseServiceSheetQueriesProps) => {
  const { data: entity } = useQuery({
    queryKey: ["service-sheet-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
    staleTime: 0, // Los datos se consideran obsoletos inmediatamente
    refetchOnMount: "always", // Siempre recargar cuando se monta el componente
    refetchOnWindowFocus: false, // No recargar al enfocar la ventana
  });

  const { data: clientsData, refetch: refetchClients } = useQuery({
    queryKey: ["clients-select-service-sheet"],
    queryFn: () =>
      getAllClients({ query: "isActive=true&limit=50000000&page=1" }),
  });

  const { data: servicesData } = useQuery({
    queryKey: ["services-select-service-sheet"],
    queryFn: () =>
      getAllByServiceSheetServices({
        query: `isActive=true&limit=50000000&page=1${
          id ? `&service_sheet_id=${id}` : ""
        }`,
      }),
  });

  const { data: productsData } = useQuery({
    queryKey: ["products-select-service-sheet"],
    queryFn: () =>
      getAllByServiceSheetProducts({
        query: `isActive=true&limit=50000000&page=1&categoryId=8f3192e0-af01-4884-9ae6-4d3612ece413${
          id ? `&service_sheet_id=${id}` : ""
        }`,
      }),
  });

  return {
    clientsData,
    servicesData,
    productsData,
    entity,
    refetchClients,
  };
};
