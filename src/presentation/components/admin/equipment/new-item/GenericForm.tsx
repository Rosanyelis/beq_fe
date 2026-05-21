import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { Body } from "./components";

export const GenericForm = ({ isModal, setShowModalEquipmen }: { isModal?: boolean, setShowModalEquipmen?: (show: boolean) => void }) => {
  return (
    <>
      <KTCard>
        <Body isModal={isModal} setShowModalEquipmen={setShowModalEquipmen} />
      </KTCard>
    </>
  );
};

export const NewWrapper = ({ isModal, setShowModalEquipmen }: { isModal?: boolean, setShowModalEquipmen?: (show: boolean) => void }) => (
  <Content>
    <GenericForm isModal={isModal} setShowModalEquipmen={setShowModalEquipmen} />
  </Content>
);


