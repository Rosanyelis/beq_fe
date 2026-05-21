import { FC } from "react";
import { ToolbarWrapper } from "../../../_metronic/layout/components/toolbar";
// COMENTADO: Selector de tienda
// import { StoreSelector } from "../../components/StoreSelector";
import { ServiceSheetsByState } from "../../../presentation/components/admin/ServiceSheet/list-by-state/ServiceSheetsByState";

const InicioPage: FC = () => (
    <>
        <div className="d-flex flex-column flex-column-fluid m-9">
            <h1 className="text-gray-900 fw-bold fs-1 mb-5">Inicio</h1>
            {/* COMENTADO: Selector de tienda de trabajo */}
            {/* <div className="card mb-5 mb-xl-10">
                <div className="card-header border-0">
                    <div className="card-title m-0">
                        <h3 className="fw-bold m-0">Selecciona tu Tienda de Trabajo</h3>
                    </div>
                    <div className="card-toolbar">
                        <span className="text-muted fs-7">Haz clic en una tienda para seleccionarla</span>
                    </div>
                </div>
                <div className="card-body pt-0">
                    <StoreSelector />
                </div>
            </div> */}
            <ServiceSheetsByState />
        </div>
        <ToolbarWrapper />
    </>
)

const IncioWrapper: FC = () => {
    return (
        <>
           {/* <PageTitle breadcrumbs={[]}>Inicio</PageTitle> */}
            <InicioPage />
        </>
    )
}

export { IncioWrapper };
