type Action = "save" | "update" | "load"
interface ListLoadingProps {
    itemName: string;
    action?: Action
}

const ListLoading: React.FC<ListLoadingProps> = ({ itemName = "Datos", action = 'load' }) => {
    const mapAction = (action: Action) => {
        switch (action) {
            case "save": return "Guardando";
            case "load": return "Cargando";
            case "update": return "Actualizando";
        }
    }

    const actionName = mapAction(action);

    return (
        <div className="modal-overlay position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50"
            style={{
                zIndex: 999
            }}>
            <div
                className="bg-white text-muted fw-medium rounded shadow-lg 
               p-16 text-center d-flex flex-column align-items-center"
            >
                <div
                    className="spinner-border text-primary"
                    style={{ width: "4rem", height: "4rem" }}
                    role="status"
                >
                    <span className="visually-hidden">{actionName} {itemName}...</span>
                </div>
                <p className="fs-2 mt-4">{actionName} {itemName}...</p>
            </div>
        </div>
    );
};

export { ListLoading };
