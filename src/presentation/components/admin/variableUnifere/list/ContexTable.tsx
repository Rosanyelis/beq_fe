import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { ListViewProvider,QueryRequestProvider,QueryResponseProvider } from "../../../../context/admin/variableUnifere/index";
import { HeaderTable } from "./components/header/HeaderTable";
import { TableList } from "./table/TableList";
import { TABLE_OPTIONS } from "../../../../../domain/models/admin/variableUnifere/ModuleModel";

// paso 1 creamos el espacio para el contexto

// esto seria el modulo que se divide en 2 componentes
// 1. el componente HeaderTableModule es donde estan los filtros y los botoenes
// 2. el componente TableListModule es donde estan las columnas y las filas
// Nota en table/columns/_columns.tsx se definen las columnas que lleva la tabla
const ListItem = () => {
  return (
    <>
      <KTCard>
        <HeaderTable />
        <TableList />
      </KTCard>
    </>
  );
};

// Componente wrapper que inicializa la URL antes de renderizar
const URLInitializer = ({ children }: { children: React.ReactNode }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const DEFAULT_TABLE = TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model")?.value || TABLE_OPTIONS[TABLE_OPTIONS.length - 1].value;
  
  useEffect(() => {
    // Si no hay table_name en la URL, establecerlo inmediatamente
    if (!searchParams.get("table_name")) {
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("table_name", DEFAULT_TABLE);
      setSearchParams(newSearchParams, { replace: true });
    }
  }, []); // Solo al montar

  return <>{children}</>;
};

// creamos el contexto para englobar el modulo
const ContexTable = () => (
  <URLInitializer>
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <ToolbarWrapper />
          <Content>
            <ListItem />
          </Content>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  </URLInitializer>
);

export { ContexTable };
