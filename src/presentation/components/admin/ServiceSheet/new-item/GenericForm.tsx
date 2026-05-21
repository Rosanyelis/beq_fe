import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { Header, Body, Footer } from "./components";

export const GenericForm = () => {
  return (
    <>
      <KTCard>
        {/* <Header /> */}
        <Body />
        {/* <Footer /> */}
      </KTCard>
    </>
  );
};

export const NewWrapper = () => (
  <Content>
    <GenericForm />
  </Content>
);
