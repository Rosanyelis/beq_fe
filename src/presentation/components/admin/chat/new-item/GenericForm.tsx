import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { Header, Body, Footer } from "./components";

export const GenericForm = ({ isModal, setShowModalClient }: { isModal?: boolean, setShowModalClient?: (show: boolean) => void }) => {
  return (
    <>
      <KTCard>
        {/* <Header /> */}
        <Body isModal={isModal} setShowModalClient={setShowModalClient} />
        {/* <Footer /> */}
      </KTCard>
    </>
  );
};

export const NewWrapper = ({ isModal, setShowModalClient }: { isModal?: boolean, setShowModalClient?: (show: boolean) => void }) => (
  <Content>
    <GenericForm isModal={isModal} setShowModalClient={setShowModalClient} />
  </Content>
);
