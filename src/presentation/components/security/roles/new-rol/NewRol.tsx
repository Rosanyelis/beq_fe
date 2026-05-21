import { KTCard } from "../../../../../_metronic/helpers"
import { Content } from "../../../../../_metronic/layout/components/content"
import { ToolbarWrapper } from "../../../../../_metronic/layout/components/toolbar"
import { FromCreateRol } from "./form/FromCreateRol"

const NewRol = () => {
  return (
    <>
      <KTCard>
        <FromCreateRol />
      </KTCard>
    </>
  )
}

const NewRolWrapper = () => (
  <div>
    <ToolbarWrapper />
    <Content>
      <NewRol />
    </Content>
  </div>

)

export { NewRolWrapper }
