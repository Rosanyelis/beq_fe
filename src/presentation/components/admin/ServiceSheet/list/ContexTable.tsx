import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { ListViewProvider } from "../../../../context/admin/ServiceSheet/ListViewProvider";
import { QueryRequestProvider } from "../../../../context/admin/ServiceSheet/QueryRequestProvider";
import { QueryResponseProvider } from "../../../../context/admin/ServiceSheet/QueryResponseProvider";
import { HeaderTable } from "./components/header/HeaderTable";
import { TableList } from "./table/TableList";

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

// creamos el contexto para englobar el modulo
const ContexTable = () => (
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
);

export { ContexTable };
