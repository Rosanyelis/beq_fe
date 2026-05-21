import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { ListViewProvider } from "../../../../context/finance/transaction/ListViewProvider";
import { QueryRequestProvider } from "../../../../context/finance/transaction/QueryRequestProvider";
import { QueryResponseProvider } from "../../../../context/finance/transaction/QueryResponseProvider";
import { HeaderTable } from "./components/header/HeaderTable";
import { TableList } from "./table/TableList";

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

