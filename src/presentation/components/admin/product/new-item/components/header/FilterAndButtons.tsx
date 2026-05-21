import { FC } from "react";
interface Props {}
export const FilterAndButtons: FC<Props> = ({}) => {
  return (
    <div className="card-title">
      <div className={`advanced-search-container visible`}>
        <div className="card-body py-4 row my-1 gap-4">
          {/* filtros */}
          <div className="separator separator-dashed mt-2 mb-6"></div>
          {/* botones */}
        </div>
      </div>
    </div>
  );
};
