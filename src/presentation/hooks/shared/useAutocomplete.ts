import { useState } from "react";
import { useQuery, QueryFunction } from "@tanstack/react-query";

export function useAutocomplete<T>(queryKey: string[], queryFn: QueryFunction<Array<T>>, enabled?: boolean) {
  const [value, setValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const { data, isLoading, error } = useQuery<Array<T>>({
    queryKey,
    queryFn,
    enabled,
    refetchOnWindowFocus: false,
  });

  return {
    value,
    setValue,
    searchValue,
    setSearchValue,
    data,
    isLoading,
    error,
  };
}
