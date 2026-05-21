import { FC } from "react";
import { FilterAndButtons } from "./FilterAndButtons";

interface Props {}
export const Header: FC<Props> = () => {
  return (
    <div>
      <h2 className="card-header align-content-center">Crear (Nombre del modulo)</h2>
      <FilterAndButtons  />
    </div>
  );
};
