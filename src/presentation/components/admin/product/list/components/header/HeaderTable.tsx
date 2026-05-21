import { useListView } from "../../../../../../context/admin/product/ListViewProvider";
import { FilterListTable } from "./FilterListTable";
import { GroupingListTableModule } from "./GroupingListTable";
import { ToolbarListTable } from "./ToolbarListTable";

export const HeaderTable = () => {
  const { selected } = useListView();
  return (
    <div>
      <h2 className="card-header align-content-center">Listado de Productos</h2>
      <FilterListTable />
      <div className="card-header d-flex justify-content-end border-0 pt-6">
        <div className="card-toolbar gap-4">
          {selected.length > 0 && <GroupingListTableModule />}
          <ToolbarListTable />
        </div>
      </div>
    </div>
  );
};


