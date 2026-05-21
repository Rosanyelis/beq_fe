import { useLocation } from "react-router-dom";

export const getQueryParams = (query: string) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  return searchParams.get(query);
};
