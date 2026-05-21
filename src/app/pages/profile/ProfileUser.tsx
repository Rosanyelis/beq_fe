import { FC } from "react";
import { PageTitle } from '../../../_metronic/layout/core'
import { ToolbarWrapper } from "../../../_metronic/layout/components/toolbar";
import PasswordChangePage from "./ProfilePage";
import { Content } from "../../../_metronic/layout/components/content";

const ProfileUserPage: FC = () => (
    <>
        <ToolbarWrapper />
        <Content>
            <PasswordChangePage />
        </Content>
    </>
)

const ProfileUserWrapper: FC = () => {
    return (
        <>
            <PageTitle breadcrumbs={[]}>Perfil</PageTitle>
            <ProfileUserPage />
        </>
    )
}

export { ProfileUserWrapper }