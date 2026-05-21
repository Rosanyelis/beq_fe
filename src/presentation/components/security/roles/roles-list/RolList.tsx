import { UsersListHeader } from "./components/header/RolesListHeader";
import { RolesTable } from "./table/RolesTable";
import { KTCard } from "../../../../../_metronic/helpers";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { Content } from "../../../../../_metronic/layout/components/content";
import {
  QueryRequestProvider,
  QueryResponseProvider,
  ListViewProvider,
} from "../../../../context/security/role";

const RolesList = () => {
  return (
    <>
      <KTCard>
        <UsersListHeader />
        <RolesTable />
      </KTCard>
    </>
  );
};

const RolesListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ToolbarWrapper />
        <Content>
          <RolesList />
        </Content>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
);

export { RolesListWrapper };
