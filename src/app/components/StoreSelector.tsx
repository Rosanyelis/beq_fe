import { FC, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import VR from "../../application/useCases/general/general";
import { KTIcon } from "../../_metronic/helpers";
import clsx from "clsx";

export const STORE_ID_LOCAL_STORAGE_KEY = "kt-selected-store-id";

/**
 * Obtiene el ID de la tienda seleccionada desde localStorage
 * @returns El ID de la tienda o null si no hay ninguna seleccionada
 */
export const getSelectedStoreId = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORE_ID_LOCAL_STORAGE_KEY);
};

/**
 * Establece el ID de la tienda seleccionada en localStorage
 * @param storeId El ID de la tienda a guardar
 */
export const setSelectedStoreId = (storeId: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORE_ID_LOCAL_STORAGE_KEY, storeId);
};

interface StoreSelectorProps {
  colClass?: string;
}

export const StoreSelector: FC<StoreSelectorProps> = () => {
  const [selectedStoreId, setSelectedStoreIdState] = useState<string>("");

  // Obtener la lista de tiendas
  const { data: storesList, isLoading } = useQuery({
    queryKey: ["stores"],
    queryFn: () => VR.getStoresListUseCase(),
  });

  // Cargar la tienda seleccionada del localStorage al montar el componente
  useEffect(() => {
    const savedStoreId = getSelectedStoreId();
    if (savedStoreId) {
      setSelectedStoreIdState(savedStoreId);
    }
  }, []);

  // Guardar en localStorage cuando se seleccione una tienda
  const handleStoreSelect = (storeId: string) => {
    setSelectedStoreIdState(storeId);
    setSelectedStoreId(storeId);
  };

  // Limpiar la selección de tienda
  const handleClearSelection = () => {
    setSelectedStoreIdState("");
    localStorage.removeItem(STORE_ID_LOCAL_STORAGE_KEY);
  };

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-10">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (!storesList || storesList.length === 0) {
    return (
      <div className="alert alert-info">
        <KTIcon iconName="information-5" className="fs-2hx text-info me-4" />
        <span>No hay tiendas disponibles</span>
      </div>
    );
  }

  return (
    <div className="row g-4 justify-content-center">
      {/* Opción para limpiar selección */}
      <div className="col-lg-3 col-md-4 col-sm-6">
        <div
          onClick={handleClearSelection}
          className={clsx(
            "card cursor-pointer h-100 position-relative",
            {
              "border border-secondary border-active-secondary shadow-sm": !selectedStoreId,
              "border border-gray-300": selectedStoreId,
            }
          )}
          style={{
            transition: "all 0.3s ease",
            transform: !selectedStoreId ? "scale(1.02)" : "scale(1)",
          }}
          onMouseEnter={(e) => {
            if (selectedStoreId) {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            }
          }}
          onMouseLeave={(e) => {
            if (selectedStoreId) {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "";
            }
          }}
        >
          <div className="card-body d-flex flex-column align-items-center justify-content-center p-6">
            <div
              className={clsx(
                "mb-4 d-flex align-items-center justify-content-center rounded-circle",
                {
                  "bg-light-secondary": !selectedStoreId,
                  "bg-light": selectedStoreId,
                }
              )}
              style={{
                width: "80px",
                height: "80px",
                transition: "all 0.3s ease",
              }}
            >
              <KTIcon
                iconName="cross"
                className={clsx("fs-2x", {
                  "text-secondary": !selectedStoreId,
                  "text-gray-600": selectedStoreId,
                })}
              />
            </div>
            <h4
              className={clsx("fw-bold mb-2 text-center", {
                "text-secondary": !selectedStoreId,
                "text-gray-800": selectedStoreId,
              })}
            >
              Sin Tienda
            </h4>
            <span className="text-muted fs-7 text-center">
              Limpiar selección
            </span>
            {!selectedStoreId && (
              <div className="mt-3">
                <span className="badge badge-circle badge-secondary">
                  <KTIcon iconName="check" className="fs-7" />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lista de tiendas */}
      {storesList.map((store) => {
        const isSelected = selectedStoreId === store.prefix_id.toString();
        return (
          <div key={store.prefix_id} className="col-lg-3 col-md-4 col-sm-6">
            <div
              onClick={() => handleStoreSelect(store.prefix_id.toString())}
              className={clsx(
                "card cursor-pointer h-100 position-relative",
                {
                  "border border-primary border-active-primary shadow-sm": isSelected,
                  "border border-gray-300": !isSelected,
                }
              )}
              style={{
                transition: "all 0.3s ease",
                transform: isSelected ? "scale(1.02)" : "scale(1)",
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "";
                }
              }}
            >
              <div className="card-body d-flex flex-column align-items-center justify-content-center p-6">
                <div
                  className={clsx(
                    "mb-4 d-flex align-items-center justify-content-center rounded-circle",
                    {
                      "bg-light-primary": isSelected,
                      "bg-light": !isSelected,
                    }
                  )}
                  style={{
                    width: "80px",
                    height: "80px",
                    transition: "all 0.3s ease",
                  }}
                >
                  <KTIcon
                    iconName="shop"
                    className={clsx("fs-2x", {
                      "text-primary": isSelected,
                      "text-gray-600": !isSelected,
                    })}
                  />
                </div>
                <h4
                  className={clsx("fw-bold mb-2 text-center", {
                    "text-primary": isSelected,
                    "text-gray-800": !isSelected,
                  })}
                >
                  {store.name}
                </h4>
                <span className="text-muted fs-7 text-center">
                  ID: {store.prefix_id}
                </span>
                {isSelected && (
                  <div className="mt-3">
                    <span className="badge badge-circle badge-primary">
                      <KTIcon iconName="check" className="fs-7" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

