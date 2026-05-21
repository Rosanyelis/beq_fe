import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  productCreateInitValues,
} from "../../../../../../domain/models/admin/product/ModuleModel";
import { createSchema } from "../schema/CreateSchema";

import VG from "../../../../../../application/useCases/general/general";

import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/admin/product/create";
import { getById } from "../../../../../../application/useCases/admin/product/getById";
import { update } from "../../../../../../application/useCases/admin/product/update";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField, TextAreaField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";
import { CheckboxGroup } from "../../../../shared/usePrimary/CheckboxGroup";
import { Checkbox } from "../../../../shared/Checkbox";
import SelectMultiple from "../../../../shared/usePrimary/SelectMultiple";
import { getAll as getAllSuppliers } from "../../../../../../application/useCases/admin/supplier/getAll";
import { IVolumePrice } from "../../../../../../domain/models/admin/product/ModuleModel";

interface Props {}

const validateRequiredFields = (
  notificationService: NotificationService,
  values: ICreateModuleRequest | IUpdateModuleRequest
) => {
  if (!values.code || values.code.trim() === "") {
    notificationService.error("El código es obligatorio");
    return false;
  }
  if (!values.name || values.name.trim() === "") {
    notificationService.error("El nombre es obligatorio");
    return false;
  }
  return true;
};

export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [productDataState, setProductDataState] = useState<
    ICreateModuleRequest | IUpdateModuleRequest
  >(productCreateInitValues);
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  // --- Queries ---
  const { data: product } = useQuery({
    queryKey: ["product-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  const { data: status } = useQuery({
    queryKey: ["status"],
    queryFn: () => VG.getActiveStatusListUseCase(false),
  });

  // Queries para variables unificadas
  const { data: categories } = useQuery({
    queryKey: ["categories-product"],
    queryFn: () =>
      VG.getVariableUnifereListUseCase("admin_type_category_product"),
  });

  const { data: colors } = useQuery({
    queryKey: ["colors"],
    queryFn: () => VG.getVariableUnifereListUseCase("admin_type_color"),
  });

  const { data: materials } = useQuery({
    queryKey: ["materials"],
    queryFn: () => VG.getVariableUnifereListUseCase("admin_type_material"),
  });

  const { data: customizationTypes } = useQuery({
    queryKey: ["customization-types"],
    queryFn: () =>
      VG.getVariableUnifereListUseCase("admin_type_customization_type"),
  });

  // Query para proveedores
  const { data: suppliersData } = useQuery({
    queryKey: ["suppliers-active"],
    queryFn: () =>
      getAllSuppliers({ query: "isActive=true&limit=10000&page=1" }),
  });

  // --- Inicialización de datos ---
  useEffect(() => {
    if (!product && !isEdit) return;

    // Parsear volume_price si viene como string JSON
    // let volumePrice: IVolumePrice[] = [];
    // if (product?.volume_price) {
    //   if (typeof product.volume_price === "string") {
    //     try {
    //       volumePrice = JSON.parse(product.volume_price);
    //     } catch {
    //       volumePrice = [];
    //     }
    //   } else if (Array.isArray(product.volume_price)) {
    //     volumePrice = product.volume_price;
    //   }
    // }

    // Helper para extraer IDs de arrays que pueden ser strings o objetos con id
    const extractIds = (arr: any): string[] => {
      if (!arr) return [];
      const array = Array.isArray(arr) ? arr : [arr];
      return array.map((item: any) => {
        if (typeof item === "string") return item;
        if (typeof item === "object" && item?.id) return String(item.id);
        return String(item);
      });
    };

    // Helper para extraer IDs numéricos de arrays que pueden ser números o objetos con id
    const extractNumericIds = (arr: any): number[] => {
      if (!arr) return [];
      const array = Array.isArray(arr) ? arr : [arr];
      return array.map((item: any) => {
        if (typeof item === "number") return item;
        if (typeof item === "object" && item?.id) return Number(item.id);
        return Number(item);
      });
    };

    const initialData: ICreateModuleRequest | IUpdateModuleRequest = {
      id: product?.id || 0,
      code: product?.code || "",
      name: product?.name || "",
      category: product?.category ? extractIds(product.category) : [],
      description: product?.description || "",
      subcategory: product?.subcategory ? extractIds(product.subcategory) : [],
      color: product?.color ? extractIds(product.color) : [],
      size_or_capacity: product?.size_or_capacity || "",
      weight_grams: product?.weight_grams || null,
      material: product?.material ? extractIds(product.material) : [],
      customization_type: product?.customization_type ? extractIds(product.customization_type) : [],
      customizable: product?.customizable ?? false,
      url: product?.url || "",
      supplier: product?.supplier ? extractNumericIds(product.supplier) : [],
      alternate_supplier: product?.alternate_supplier ? extractNumericIds(product.alternate_supplier) : [],
      production_time_days: product?.production_time_days || null,
      moq: product?.moq || null,
      stock: product?.stock || null,
      cost_price: product?.cost_price || 0,
      sale_price: product?.sale_price || 0,
      // volume_price: volumePrice,
      main_image: product?.main_image || "",
      // secondary_images: Array.isArray(product?.secondary_images)
      //   ? product.secondary_images
      //   : [],
      status: product?.status ?? true,
      product_state: product?.product_state ?? undefined,
    };
    setProductDataState(initialData);
    // Actualizar formik con los valores iniciales
    Object.keys(initialData).forEach((key) => {
      formik.setFieldValue(key, initialData[key as keyof typeof initialData]);
    });
  }, [product, isEdit]);

  // --- Formik ---
  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: productDataState ?? productCreateInitValues,
    validationSchema: createSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateRequiredFields(notificationService, values)) return;
      setLoading(true);

      try {
        if (isEdit) {
          await update({ payload: values as IUpdateModuleRequest });
          notificationService.success("Producto actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Producto creado con éxito");
        }

        navigate("/admin/productos");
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
    if (!isEdit) formik.setFieldValue("status", true);
    navigate("/admin/productos");
  };

  // Handler para agregar imagen secundaria
  // const handleAddSecondaryImage = () => {
  //   const currentImages = formik.values.secondary_images || [];
  //   formik.setFieldValue("secondary_images", [...currentImages, ""]);
  // };

  // Handler para remover imagen secundaria
  // const handleRemoveSecondaryImage = (index: number) => {
  //   const currentImages = formik.values.secondary_images || [];
  //   formik.setFieldValue(
  //     "secondary_images",
  //     currentImages.filter((_, i) => i !== index)
  //   );
  // };

  // Handler para actualizar imagen secundaria
  // const handleUpdateSecondaryImage = (index: number, value: string) => {
  //   const currentImages = formik.values.secondary_images || [];
  //   const updatedImages = [...currentImages];
  //   updatedImages[index] = value;
  //   formik.setFieldValue("secondary_images", updatedImages);
  // };

  // Handlers para volume_price
  // const handleAddVolumePrice = () => {
  //   const currentPrices = formik.values.volume_price || [];
  //   formik.setFieldValue("volume_price", [
  //     ...currentPrices,
  //     { units: 1, price: 0 },
  //   ]);
  // };

  // const handleRemoveVolumePrice = (index: number) => {
  //   const currentPrices = formik.values.volume_price || [];
  //   formik.setFieldValue(
  //     "volume_price",
  //     currentPrices.filter((_, i) => i !== index)
  //   );
  // };

  // const handleUpdateVolumePrice = (
  //   index: number,
  //   field: "units" | "price",
  //   value: number
  // ) => {
  //   const currentPrices = formik.values.volume_price || [];
  //   const updatedPrices = [...currentPrices];
  //   updatedPrices[index] = { ...updatedPrices[index], [field]: value };
  //   formik.setFieldValue("volume_price", updatedPrices);
  // };

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">
            {isEdit ? "Editar Producto" : "Crear Producto"}
          </h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              {/* Campos Obligatorios Básicos */}
              <InputField
                id="code"
                name="code"
                label="Código"
                placeholder="Ej: T01, M05, I12"
                colClass="col-md-6"
                formik={formik}
                required
                isAutoComplete={false}
                maxLength={50}
              />

              <InputField
                id="name"
                name="name"
                label="Nombre"
                placeholder="Ingresa el nombre del producto"
                colClass="col-md-6"
                formik={formik}
                required
                isAutoComplete={false}
                maxLength={255}
              />

              {/* Precios */}
              <InputField
                id="cost_price"
                name="cost_price"
                label="Precio de Compra"
                placeholder="0.00"
                colClass="col-md-6"
                formik={formik}
                type="number"
                required
                min="0"
              />

              <InputField
                id="sale_price"
                name="sale_price"
                label="Precio de Venta"
                placeholder="0.00"
                colClass="col-md-6"
                formik={formik}
                type="number"
                required
                min="0"
              />

              {/* Especificaciones Técnicas - Inputs */}
              <InputField
                id="size_or_capacity"
                name="size_or_capacity"
                label="Talla/Tamaño/Capacidad"
                placeholder="Ej: M, L, XL o 500ml"
                colClass="col-md-6"
                formik={formik}
                isAutoComplete={false}
                maxLength={100}
              />

              <InputField
                id="weight_grams"
                name="weight_grams"
                label="Peso (gramos)"
                placeholder="0"
                colClass="col-md-6"
                formik={formik}
                type="number"
                min="0"
              />

              <InputField
                id="url"
                name="url"
                label="URL del Producto"
                placeholder="https://ejemplo.com/producto"
                colClass="col-md-6"
                formik={formik}
                type="url"
                isAutoComplete={false}
              />

              {/* Producción - Inputs */}
              <InputField
                id="production_time_days"
                name="production_time_days"
                label="Tiempo de Producción (días)"
                placeholder="0"
                colClass="col-md-6"
                formik={formik}
                type="number"
                min="0"
              />

              <InputField
                id="moq"
                name="moq"
                label="MOQ (Mínimo de Compra)"
                placeholder="0"
                colClass="col-md-6"
                formik={formik}
                type="number"
                min="1"
              />

              <InputField
                id="stock"
                name="stock"
                label="Stock Disponible"
                placeholder="0"
                colClass="col-md-6"
                formik={formik}
                type="number"
                min="0"
              />

              {/* <div className="col-md-6">
                <label className="form-label fw-bold">Estado del Producto</label>
                <Checkbox
                  id="product_state"
                  name="product_state"
                  label="Activo"
                  checked={formik.values.product_state ?? false}
                  onChange={(checked) => formik.setFieldValue("product_state", checked)}
                />
              </div> */}

              {/* Multi Selects - Agrupados */}
              <div className="col-md-6">
                <SelectMultiple
                  name="category"
                  label="Categorías"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    categories?.map((cat) => ({
                      value: cat.value?.toString() || "",
                      name: cat.name,
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              <div className="col-md-6">
                <SelectMultiple
                  name="subcategory"
                  label="Subcategorías"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    categories?.map((cat) => ({
                      value: cat.value?.toString() || "",
                      name: cat.name,
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              <div className="col-md-6">
                <SelectMultiple
                  name="color"
                  label="Colores"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    colors?.map((color) => ({
                      value: color.value?.toString() || "",
                      name: color.name,
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              <div className="col-md-6">
                <SelectMultiple
                  name="material"
                  label="Materiales"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    materials?.map((mat) => ({
                      value: mat.value?.toString() || "",
                      name: mat.name,
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              <div className="col-md-6">
                <SelectMultiple
                  name="customization_type"
                  label="Tipos de Personalización"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    customizationTypes?.map((type) => ({
                      value: type.value?.toString() || "",
                      name: type.name,
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              <div className="col-md-6">
                <SelectMultiple
                  name="supplier"
                  label="Proveedores Principales"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    suppliersData?.data?.map((supplier) => ({
                      value: supplier.id?.toString() || "",
                      name: `${supplier.name} ${
                        supplier.lastnames || ""
                      }`.trim(),
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              <div className="col-md-6">
                <SelectMultiple
                  name="alternate_supplier"
                  label="Proveedores Alternos"
                  formik={formik}
                  IsMultiple={true}
                  options={
                    suppliersData?.data?.map((supplier) => ({
                      value: supplier.id?.toString() || "",
                      name: `${supplier.name} ${
                        supplier.lastnames || ""
                      }`.trim(),
                    })) || []
                  }
                  className="col-md-12"
                />
              </div>

              {/* Multimedia */}
              <InputField
                id="main_image"
                name="main_image"
                label="Imagen Principal (URL)"
                placeholder="https://ejemplo.com/imagen.jpg"
                colClass="col-md-6"
                formik={formik}
                type="url"
                isAutoComplete={false}
              />

              {/* Descripción */}
              <div className="col-md-12">
                <TextAreaField
                  id="description"
                  name="description"
                  label="Descripción"
                  placeholder="Ingresa la descripción detallada del producto"
                  colClass="col-md-12"
                  formik={formik}
                  // rows={4}
                  // maxLength={2000}
                />
              </div>

              {/* Imágenes Secundarias */}
              {/* <div className="col-md-12">
                <label className="form-label fw-bold">
                  Imágenes Secundarias
                </label>
                {(formik.values.secondary_images || []).map((image, index) => (
                  <div key={index} className="d-flex gap-2 mb-2">
                    <InputField
                      id={`secondary_image_${index}`}
                      name={`secondary_image_${index}`}
                      label=""
                      placeholder="https://ejemplo.com/imagen.jpg"
                      colClass="col-md-11"
                      formik={formik}
                      type="url"
                      isAutoComplete={false}
                      // value={image}
                      onChange={(e) =>
                        handleUpdateSecondaryImage(index, e.target.value)
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => handleRemoveSecondaryImage(index)}
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={handleAddSecondaryImage}
                >
                  Agregar Imagen
                </button>
              </div> */}

              {/* Precios por Volumen */}
              {/* <div className="col-md-12">
                <label className="form-label fw-bold">Precios por Volumen</label>
                {(formik.values.volume_price || []).map((priceItem, index) => (
                  <div key={index} className="d-flex gap-2 mb-2">
                    <InputField
                      id={`volume_price_units_${index}`}
                      name={`volume_price_units_${index}`}
                      label="Unidades"
                      placeholder="0"
                      colClass="col-md-5"
                      formik={formik}
                      type="number"
                      // step="1"
                      min="1"
                      // value={priceItem.units || 0}
                      onChange={(e) =>
                        handleUpdateVolumePrice(index, "units", Number(e.target.value))
                      }
                    />
                    <InputField
                      id={`volume_price_price_${index}`}
                      name={`volume_price_price_${index}`}
                      label="Precio"
                      placeholder="0.00"
                      colClass="col-md-5"
                      formik={formik}
                      type="number"
                      // step="0.01"
                      min="0"
                      // value={priceItem.price || 0}
                      onChange={(e) =>
                        handleUpdateVolumePrice(index, "price", Number(e.target.value))
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-sm btn-danger mt-8"
                      onClick={() => handleRemoveVolumePrice(index)}
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={handleAddVolumePrice}
                >
                  Agregar Precio por Volumen
                </button>
              </div> */}

              {/* Checkboxes */}

              <div className="d-flex flex-wrap gap-4 col-md-6">
                <Checkbox
                  id="customizable"
                  name="customizable"
                  label="Personalizable"
                  checked={formik.values.customizable ?? false}
                  onChange={(checked) =>
                    formik.setFieldValue("customizable", checked)
                  }
                />
              </div>
              <div className="col-md-6">
                <CheckboxGroup
                  name="status"
                  selectedValue={isEdit ? Number(formik.values.status) : 1}
                  onChange={(value) => formik.setFieldValue("status", value)}
                  disabled={!isEdit}
                  options={
                    status?.map((s) => ({
                      value: Number(s.value),
                      label: s.name,
                    })) || []
                  }
                  className="d-flex justify-content-around"
                />
              </div>
            </div>
          </div>

          <FormFooter
            isEdit={isEdit}
            handleCancel={handleCancel}
            loading={loading}
            formik={formik}
          />
        </form>
      </div>
    </div>
  );
};
