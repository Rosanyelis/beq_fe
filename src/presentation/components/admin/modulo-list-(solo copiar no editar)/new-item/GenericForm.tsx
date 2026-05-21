import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { ListViewProvider, QueryRequestProvider, QueryResponseProvider } from "../../../../context/admin/module/index";
import { Header, Body, Footer } from "./components";

export const GenericForm = () => {
  return (
    <>
      <KTCard>
        <Header />
        <Body />
        <Footer />
      </KTCard>
    </>
  );
};

export const NewWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <ToolbarWrapper />
        <Content>
          <GenericForm />
        </Content>
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
);
