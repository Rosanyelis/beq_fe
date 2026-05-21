import { createContext, Dispatch, SetStateAction, useEffect, useState } from "react";
import qs from "qs";
import { ID, QueryResponseContextProps, QueryState } from "./models";

function createResponseContext<T>(initialState: QueryResponseContextProps<T>) {
  return createContext(initialState);
}

function isNotEmpty(obj: unknown) {
  return obj !== undefined && obj !== null && obj !== "";
}

// Example: page=1&items_per_page=10&sort=id&order=desc&search=a&filter_name=a&filter_online=false
function stringifyRequestQuery(state: QueryState): string {
  const pagination = qs.stringify(state, {
    filter: ["page", "pageSize"],
    skipNulls: true,
  });
  const sort = qs.stringify(state, {
    filter: ["sort", "order"],
    skipNulls: true,
  });
  const search = isNotEmpty(state.searchTerm) ? qs.stringify(state, { filter: ["searchTerm"], skipNulls: true }) : "";
  // paso 2 para agregar filtros #0002
  // Extraer createdAt y otros filtros
  const filters = {
    name: state.filter?.name,
    startDate: state.filter?.startDate,
    endDate: state.filter?.endDate,
    deliveryStartDate: state.filter?.deliveryStartDate,
    deliveryEndDate: state.filter?.deliveryEndDate,
    userId: state.filter?.userId,
    statusId: state.filter?.statusId,
    isActive: state.filter?.isActive,
    roleId: state.filter?.roleId,
    brandId: state.filter?.brandId,
    equipmentTypeId: state.filter?.equipmentTypeId,
    clientId: state.filter?.clientId,
    modelId: state.filter?.modelId,
    categoryId: state.filter?.categoryId,
    supplierId: state.filter?.supplierId,
    storeId: state.filter?.storeId,
    warehouseId: state.filter?.warehouseId,
    inventarioTipoOrigenId: state.filter?.inventarioTipoOrigenId,
    inventarioTipoDocumentoId: state.filter?.inventarioTipoDocumentoId,
    inventarioDocumentoId: state.filter?.inventarioDocumentoId,
    onlyLast: state.filter?.onlyLast,
    totalGlobal: state.filter?.totalGlobal,
    table_name: state.filter?.table_name,
    vehicle_id: state.filter?.vehicle_id,
    statusProcess: state.filter?.statusProcess,
  };
  const {startDate, ...otherFilters } = filters;
  // Procesar otros filtros con lowercase|
  const otherFilterString = Object.entries(otherFilters)
    .filter(([_, value]) => isNotEmpty(value))
    .map(([key, value]) => `${key}=${value?.toString()}`)
    .join("&");

  // Procesar CreatedAt sin lowercase
  const createdAtFilter = startDate ? `startDate=${startDate}` : "";

  // Combinar todo sin aplicar lowercase al final
  return [
    pagination,
    sort,
    search,
    otherFilterString,
    createdAtFilter, // Este ya tiene el formato correcto
  ]
    .filter((f) => f)
    .join("&");
}

// Helper específico para imports: descompone filtros tanto de state.filter como de primer nivel
export function stringifyImportsRequestQuery(state: QueryState): string {
  const pagination = qs.stringify(state, {
    filter: ["page", "pageSize"],
    skipNulls: true,
  });
  const sort = qs.stringify(state, {
    filter: ["sort", "order"],
    skipNulls: true,
  });
  const search = isNotEmpty(state.searchTerm) ? qs.stringify(state, { filter: ["searchTerm"], skipNulls: true }) : "";

  // Tomar filtros tanto de primer nivel como de state.filter
  const filters = {
    ...(state.filter || {}),
    Status: state.Status,
    ImportNumber: state.ImportNumber,
    RegistrationDate: state.RegistrationDate,
    ProviderName: state.ProviderName,
    Correlative: state.Correlative,
    BusinessName: state.BusinessName,
    // Agrega aquí cualquier otro filtro relevante para imports
  };

  const otherFilterString = Object.entries(filters)
    .filter(([_, value]) => isNotEmpty(value))
    .map(([key, value]) => `${key}=${value?.toString()}`)
    .join("&");

  const finalQueryString = [pagination, sort, search, otherFilterString].filter((f) => f).join("&");
  return finalQueryString;
}

function parseRequestQuery(query: string): QueryState {
  const cache: unknown = qs.parse(query);
  return cache as QueryState;
}

function calculatedGroupingIsDisabled<T>(isLoading: boolean, data: Array<T> | undefined): boolean {
  if (isLoading) {
    return true;
  }

  return !data || !data.length;
}

function calculateIsAllDataSelected<T>(data: Array<T> | undefined, selected: Array<ID>): boolean {
  if (!data) {
    return false;
  }

  return data.length > 0 && data.length === selected.length;
}

function groupingOnSelect(id: ID, selected: Array<ID>, setSelected: Dispatch<SetStateAction<Array<ID>>>) {
  if (!id) {
    return;
  }

  if (selected.includes(id)) {
    setSelected(selected.filter((itemId) => itemId !== id));
  } else {
    const updatedSelected = [...selected];
    updatedSelected.push(id);
    setSelected(updatedSelected);
  }
}

function groupingOnSelectAll<T>(
  isAllSelected: boolean,
  setSelected: Dispatch<SetStateAction<Array<ID>>>,
  data?: Array<T & { id?: ID }>
) {
  if (isAllSelected) {
    setSelected([]);
    return;
  }

  if (!data || !data.length) {
    return;
  }

  setSelected(data.filter((item) => item.id).map((item) => item.id));
}

// Hook
function useDebounce(value: string | undefined, delay: number) {
  // State and setters for debounced value
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(
    () => {
      // Update debounced value after delay
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);
      // Cancel the timeout if value changes (also on delay change or unmount)
      // This is how we prevent debounced value from updating if value is changed ...
      // .. within the delay period. Timeout gets cleared and restarted.
      return () => {
        clearTimeout(handler);
      };
    },
    [value, delay] // Only re-call effect if value or delay changes
  );
  return debouncedValue;
}

export {
  createResponseContext,
  stringifyRequestQuery,
  parseRequestQuery,
  calculatedGroupingIsDisabled,
  calculateIsAllDataSelected,
  groupingOnSelect,
  groupingOnSelectAll,
  useDebounce,
  isNotEmpty,
};
