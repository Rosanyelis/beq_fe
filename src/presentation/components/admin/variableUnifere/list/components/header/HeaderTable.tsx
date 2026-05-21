// nota asegurate de usar el useListView del contexto del modulo deseado
import { useListView } from "../../../../../../context/admin/variableUnifere/ListViewProvider";
import { FilterListTable } from "./FilterListTable";

// componentes
import { GroupingListTableModule } from "./GroupingListTable";
import { ToolbarListTable } from "./ToolbarListTable";
import { TableToggle } from "./TableToggle";

export const HeaderTable = () => {
  const { selected } = useListView();
  return (
    <div>
      <h2 className="card-header align-content-center">Listado de Variables Unificadas</h2>

      {/* TableToggle es donde estan los tags/toggles para cambiar de tabla rápidamente */}
      <div className="card-body pb-0">
        <TableToggle />
      </div>

      {/* FilterListTableModule es donde estan los filtros */}
      <FilterListTable />
      {/* ListToolbar es donde estan los botones */}
      <div className="card-header d-flex justify-content-end border-0 pt-6">
        <div className="card-toolbar gap-4">
          {/*GroupingListTableModule es donde estan los botoenes de agrupacion cuando selecionan un check en la lista  */}
          {selected.length > 0 && <GroupingListTableModule />}
          {/* ToolbarListTableModule es donde estan los botones como por ejemplo crear */}
          <ToolbarListTable />
        </div>
      </div>
    </div>
  );
};
