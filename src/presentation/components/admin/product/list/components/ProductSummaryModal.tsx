import React, { FC } from "react";
import ModalComponent from "../../../../shared/Modal";
import { IListItem } from "../../../../../../../domain/models/admin/product/ModuleModel";
import { ArrayInfoCell } from "../table/columns/ArrayInfoCell";
import { NumberInfoCell } from "../table/columns/NumberInfoCell";
import { BooleanInfoCell } from "../table/columns/BooleanInfoCell";

interface ProductSummaryModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
  product: IListItem | null;
}

export const ProductSummaryModal: FC<ProductSummaryModalProps> = ({
  show,
  setShow,
  product,
}) => {
  if (!product) return null;

  // Solo usar la imagen principal
  const mainImage = product.main_image || null;

  return (
    <ModalComponent
      show={show}
      setShowModal={setShow}
      title={`Resumen del Producto`}
      size="xl"
    >
      <div className="p-4">
        {/* Nombre del Producto */}
        <div className="mb-4 pb-4 border-bottom">
          <h2 className="fw-bolder text-gray-800 mb-2">{product.name || "Sin nombre"}</h2>
          <div className="d-flex align-items-center gap-3">
            <span className="badge badge-light-primary fs-6">
              Código: {product.code || "-"}
            </span>
            {product.status !== undefined && (
              <span
                className={`badge fs-6 ${
                  product.status ? "badge-light-success" : "badge-light-danger"
                }`}
              >
                {product.status ? "Activo" : "Inactivo"}
              </span>
            )}
          </div>
        </div>

        {/* Previsualización de Imagen Principal */}
        {mainImage ? (
          <div className="mb-4 pb-4 border-bottom">
            <h5 className="fw-bold mb-3">Imagen del Producto</h5>
            <div className="row">
              <div className="col-12">
                <div
                  className="card border-0 shadow-sm"
                  style={{ height: "400px", overflow: "hidden" }}
                >
                  <img
                    src={mainImage}
                    alt={product.name || "Producto"}
                    className="w-100 h-100"
                    style={{
                      objectFit: "contain",
                      backgroundColor: "#f5f5f5",
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://via.placeholder.com/400x400?text=Imagen+no+disponible";
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-4 pb-4 border-bottom">
            <div className="card border-0 bg-light p-5 text-center">
              <span className="text-muted">No hay imagen disponible para este producto</span>
            </div>
          </div>
        )}

        {/* Resumen de Información */}
        <div className="row g-4">
          {/* Columna Izquierda */}
          <div className="col-md-6">
            <h5 className="fw-bold mb-3 pb-2 border-bottom">Información General</h5>
            <div className="table-responsive">
              <table className="table">
                <tbody>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3" style={{ width: "40%" }}>
                      Descripción:
                    </td>
                    <td className="py-3">{product.description || "-"}</td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Categorías:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.category} maxItems={5} />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Subcategorías:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.subcategory} maxItems={5} />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Colores:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.color} maxItems={5} />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Materiales:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.material} maxItems={5} />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Tipo Personalización:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.customization_type} maxItems={5} />
                    </td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-gray-600 py-3">Personalizable:</td>
                    <td className="py-3">
                      <BooleanInfoCell value={product.customizable} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Columna Derecha */}
          <div className="col-md-6">
            <h5 className="fw-bold mb-3 pb-2 border-bottom">Especificaciones y Precios</h5>
            <div className="table-responsive">
              <table className="table">
                <tbody>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3" style={{ width: "40%" }}>
                      Talla/Tamaño:
                    </td>
                    <td className="py-3">{product.size_or_capacity || "-"}</td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Peso:</td>
                    <td className="py-3">
                      <NumberInfoCell
                        value={product.weight_grams}
                        format="number"
                        suffix=" g"
                      />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">URL:</td>
                    <td className="py-3">
                      {product.url ? (
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-decoration-underline"
                        >
                          {product.url.length > 40
                            ? `${product.url.substring(0, 40)}...`
                            : product.url}
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Proveedores:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.supplier} maxItems={5} />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Proveedores Alternos:</td>
                    <td className="py-3">
                      <ArrayInfoCell items={product.alternate_supplier} maxItems={5} />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Tiempo Prod. (días):</td>
                    <td className="py-3">
                      <NumberInfoCell
                        value={product.production_time_days}
                        format="number"
                        suffix=" días"
                      />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">MOQ:</td>
                    <td className="py-3">
                      <NumberInfoCell value={product.moq} format="number" />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Stock:</td>
                    <td className="py-3">
                      <NumberInfoCell value={product.stock} format="number" />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Precio Compra:</td>
                    <td className="py-3">
                      <NumberInfoCell value={product.cost_price} format="currency" />
                    </td>
                  </tr>
                  <tr className="border-bottom">
                    <td className="fw-bold text-gray-600 py-3">Precio Venta:</td>
                    <td className="py-3">
                      <NumberInfoCell value={product.sale_price} format="currency" />
                    </td>
                  </tr>
                  {product.price !== undefined && (
                    <tr>
                      <td className="fw-bold text-gray-600 py-3">Precio:</td>
                      <td className="py-3">
                        <NumberInfoCell value={product.price} format="currency" />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ModalComponent>
  );
};
