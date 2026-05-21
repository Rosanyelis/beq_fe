import { KTCard } from "../../../../../_metronic/helpers";
import { Content } from "../../../../../_metronic/layout/components/content";
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar";
import { FormCreateProfile } from "./form/FromCreateProfile";

const NewProfile = () => {
  return (
    <>
      <KTCard>
        <FormCreateProfile />
      </KTCard>
    </>
  );
};

const NewProfileWrapper = () => (
  <div>
    <ToolbarWrapper />
    <Content>
      <NewProfile />
    </Content>
  </div>
);

export { NewProfileWrapper };
