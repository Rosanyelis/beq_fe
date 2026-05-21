import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  inventoryCreateInitValues,
} from "../../../../../../domain/models/admin/inventory/ModuleModel";

import VR from "../../../../../../application/useCases/general/general";

import { validateNumberKey } from "../../../../../../../utils/inputValidators";
import { managerErrors } from "../../../../../../../utils/managerErrors";
import { create } from "../../../../../../application/useCases/admin/inventory/create";
import { getById } from "../../../../../../application/useCases/admin/inventory/getById";
import { getAll } from "../../../../../../application/useCases/admin/product/getAll";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";
import { inventoryCreateSchema } from "../schema/inventoryCreateSchema";
import { NotificationService } from "../../../../../../application/services/shared";
interface Props {}
const validateSupplier = (value: number | null, notificationService: NotificationService,origin: number) => {
  if (origin != 2 && value == null) {
    notificationService.error("El proveedor es obligatorio");
    return false;
  }
  return true;
};
export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [inventoryDataState, setInventoryDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    inventoryCreateInitValues
  );
  const [loading, setLoading] = useState(false);
  const [storeId, setStoreId] = useState(0);
  const previousStoreIdRef = useRef<number>(0);

  const isEdit = Boolean(id);
  const navigate = useNavigate();

  // --- Queries ---
  const { data: inventory } = useQuery({
    queryKey: ["inventory-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  const { data: storesList } = useQuery({
    queryKey: ["stores"],
    queryFn: () => VR.getStoresListUseCase(),
  });
  const { data: warehousesList } = useQuery({
    queryKey: ["warehouses", storeId],
    queryFn: () => VR.getWarehousesListUseCase(storeId),
    enabled: !!storeId,
  });
  const { data: inventarioTipoOrigenList } = useQuery({
    queryKey: ["inventarioTipoOrigen"],
    queryFn: () => VR.getInventarioTipoOrigenListUseCase(),
  });
  const { data: inventarioTipoDocumentoList } = useQuery({
    queryKey: ["inventarioTipoDocumento"],
    queryFn: () => VR.getInventarioTipoDocumentoListUseCase(),
  });
  const { data: inventarioDocumentoList } = useQuery({
    queryKey: ["inventarioDocumento"],
    queryFn: () => VR.getInventarioDocumentoListUseCase(),
  });
  const { data: status } = useQuery({
    queryKey: ["status"],
    queryFn: () => VR.getActiveStatusListUseCase(false),
  });
  const { data: articulosList } = useQuery({
    queryKey: ["articulos"],
    queryFn: () => getAll({ query: "isActive=true&limit=5000&page=1" }),
  });
  const { data: suppliersList } = useQuery({
    queryKey: ["suppliers"],
    queryFn: () => VR.getSuppliersListUseCase(),
  });

  // --- Inicialización de datos ---
  useEffect(() => {
    if (!inventory && !isEdit) return;
    const cantidad = inventory?.cantidad || 0;
    // Convertir cantidad negativa a positiva en modo edición
    const cantidadPositiva = isEdit && cantidad < 0 ? Math.abs(cantidad) : cantidad;
    setInventoryDataState({
      inventario_tipo_origen_id: inventory?.inventario_tipo_origen_id || 0,
      fecha: inventory?.fecha || new Date(),
      inventario_tipo_documento_id: inventory?.inventario_tipo_documento_id || 0,
      inventario_documento_id: inventory?.inventario_documento_id || 0,
      articulo_id: inventory?.articulo_id || 0,
      inventario_tipo_operacion_id: inventory?.inventario_tipo_operacion_id || 0,
      cantidad: cantidadPositiva,
      costo_unitario: inventory?.costo_unitario || 0,
      costo_total: inventory?.costo_total || 0,
      supplier_id: inventory?.supplier_id || 0,
      store_id: inventory?.store_id || 0,
      warehouse_id: inventory?.warehouse_id || 0,
      status: inventory?.status!,
      inventario_id: inventory?.id,
    });
  }, [inventory, isEdit]);

  // --- Formik ---
  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: inventoryDataState ?? inventoryCreateInitValues,
    validationSchema: inventoryCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSupplier(values.supplier_id, notificationService, values?.inventario_tipo_origen_id)) return;
      setLoading(true);

      try {
        await create(values as ICreateModuleRequest);
        notificationService.success("Inventario creado con éxito");
        navigate("/admin/inventario");
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  // --- Handlers ---
  const handleCancel = () => {
    formik.resetForm();
    if (!isEdit) formik.setFieldValue("status", 1);
    navigate("/admin/inventario");
  };

  useEffect(() => {
    setStoreId(inventory?.store_id || 0);
    formik.setFieldValue("store_id", inventory?.store_id || 0);
    previousStoreIdRef.current = inventory?.store_id || 0;
  }, [inventory]);

  // Resetear warehouse_id cuando el usuario cambia la tienda manualmente
  useEffect(() => {
    if (storeId && previousStoreIdRef.current !== storeId && previousStoreIdRef.current !== 0) {
      // Solo resetear si el usuario cambió la tienda (no en la carga inicial)
      formik.setFieldValue("warehouse_id", null);
    }
    previousStoreIdRef.current = storeId;
  }, [storeId]);

  // Establecer warehouse_id cuando warehousesList esté cargado en modo edición
  useEffect(() => {
    if (isEdit && warehousesList && warehousesList.length > 0 && inventory?.warehouse_id) {
      const warehouseExists = warehousesList.some(
        (warehouse: any) => warehouse.id === inventory.warehouse_id
      );
      if (warehouseExists && formik.values.warehouse_id !== inventory.warehouse_id) {
        formik.setFieldValue("warehouse_id", inventory.warehouse_id);
      }
    }
  }, [warehousesList, inventory, isEdit]);

  useEffect(() => {
    if (formik.values.inventario_tipo_origen_id == 2) {
      formik.setFieldValue("costo_unitario", 0);
    }
  }, [formik.values.inventario_tipo_origen_id]);

  // Convertir cantidad negativa a positiva en modo edición
  useEffect(() => {
    if (isEdit && inventory && inventory.cantidad < 0) {
      formik.setFieldValue("cantidad", Math.abs(inventory.cantidad));
    }
  }, [inventory, isEdit]);
  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">{isEdit ? "Editar Inventario" : "Crear Inventario"}</h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              <SelectField
                id="inventario_tipo_origen_id"
                name="inventario_tipo_origen_id"
                label="Tipo de Origen"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  inventarioTipoOrigenList?.map((origin: any) => ({
                    value: origin.value.toString(),
                    label: origin.name,
                  })) || []
                }
                disabled={isEdit}
              />
              <SelectField
                id="inventario_tipo_documento_id"
                name="inventario_tipo_documento_id"
                label="Tipo de Documento"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  inventarioTipoDocumentoList?.map((origin: any) => ({
                    value: origin.value.toString(),
                    label: origin.name,
                  })) || []
                }
              />
              <SelectField
                id="inventario_documento_id"
                name="inventario_documento_id"
                label="Documento"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  inventarioDocumentoList?.map((origin: any) => ({
                    value: origin.value.toString(),
                    label: origin.name,
                  })) || []
                }
                disabled={isEdit}
              />

              <SelectField
                id="articulo_id"
                name="articulo_id"
                label="Articulo"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  articulosList?.data?.map((origin: any) => ({
                    value: origin.id.toString(),
                    label: origin.name,
                  })) || []
                }
                disabled={isEdit}
              />

             {formik.values.inventario_tipo_origen_id != 2 && <SelectField
                id="supplier_id"
                name="supplier_id"
                label="Proveedor"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  suppliersList?.map((origin: any) => ({
                    value: origin.id.toString(),
                    label: `${origin.fullName} - ${origin.fullDocument}`,
                  })) || []
                }
              />}

              <SelectField
                id="store_id"
                name="store_id"
                label="Tienda"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  storesList?.map((origin: any) => ({
                    value: origin.prefix_id,
                    label: origin.name,
                  })) || []
                }
                onChange={(value) => setStoreId(Number(value))}
              />
              <SelectField
                id="warehouse_id"
                name="warehouse_id"
                label="Almacen"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  warehousesList?.map((origin: any) => ({
                    value: origin.id.toString(),
                    label: origin.name,
                  })) || []
                }
              />
              <InputField
                id="cantidad"
                name="cantidad"
                label="Cantidad"
                placeholder="Ingresa la cantidad"
                colClass="col-md-6"
                formik={formik}
                required
                type="number"
                min={0}
                onKeyPress={validateNumberKey}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const value = e.target.value;
                  if (value !== "" && Number(value) < 0) {
                    formik.setFieldValue("cantidad", 0);
                  } else {
                    formik.handleChange(e);
                  }
                }}
              />
              <InputField
                id="costo_unitario"
                name="costo_unitario"
                label="Costo Unitario"
                placeholder="Ingresa el costo unitario"
                colClass="col-md-6"
                formik={formik}
                required
                type="number"
                disabled={formik.values.inventario_tipo_origen_id == 2}
                // onKeyPress={validateNumberKey}
              />
            </div>
          </div>

          <FormFooter isEdit={isEdit} handleCancel={handleCancel} loading={loading} formik={formik} />
        </form>
      </div>
    </div>
  );
};
