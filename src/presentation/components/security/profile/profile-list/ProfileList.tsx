import {
  ListViewProvider,
  QueryRequestProvider,
  QueryResponseProvider,
} from "../../../../context/security/profile";
import { ProfileListHeader } from "./components/header/ProfileListHeader";
import { ProfileTable } from "./table/ProfileTable";
import { KTCard } from "../../../../../_metronic/helpers";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { Content } from "../../../../../_metronic/layout/components/content";

const ProfileList = () => {
  return (
    <>
      <KTCard>
        <ProfileListHeader />
        <ProfileTable />
      </KTCard>
    </>
  );
};

const ProfileListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ToolbarWrapper />
        <Content>
          <ProfileList />
        </Content>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
);

export { ProfileListWrapper };
