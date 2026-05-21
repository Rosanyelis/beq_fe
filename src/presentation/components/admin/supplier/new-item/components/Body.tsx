import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  supplierCreateInitValues,
} from "../../../../../../domain/models/admin/supplier/ModuleModel";
import { supplierCreateSchema } from "../schema/supplierCreateSchema";

import VR from "../../../../../../application/useCases/general/general";

import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/admin/supplier/create";
import { getById } from "../../../../../../application/useCases/admin/supplier/getById";
import { update } from "../../../../../../application/useCases/admin/supplier/update";
import { getAll as getAllProducts } from "../../../../../../application/useCases/admin/product/getAll";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField, TextAreaField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";
import { CheckboxGroup } from "../../../../shared/usePrimary/CheckboxGroup";
import SelectMultiple from "../../../../shared/usePrimary/SelectMultiple";
import { validateNumberKey } from "../../../../../../../utils/inputValidators";

interface Props {}

const validateSelectField = (
  notificationService: NotificationService,
  values: ICreateModuleRequest | IUpdateModuleRequest
) => {
  if (values.document_type == 0) {
    notificationService.error("El tipo de documento es obligatorio");
    return false;
  }
  return true;
};

export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [supplierDataState, setSupplierDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    supplierCreateInitValues
  );
  const [loading, setLoading] = useState(false);
  const [lengthDocumentType, setLengthDocumentType] = useState({ max: 0, min: 0 });

  const isEdit = Boolean(id);
  const navigate = useNavigate();

  // --- Queries ---
  const { data: supplier } = useQuery({
    queryKey: ["supplier-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  const { data: type_document } = useQuery({
    queryKey: ["type_document"],
    queryFn: () => VR.getGeneralVariablesUseCase({ category: "type_document" }),
  });

  const { data: status } = useQuery({
    queryKey: ["status"],
    queryFn: () => VR.getActiveStatusListUseCase(false),
  });

  const { data: districts } = useQuery({
    queryKey: ["districts"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_district"),
  });

  const { data: productsData } = useQuery({
    queryKey: ["products-active"],
    queryFn: () => getAllProducts({ query: "isActive=true&limit=10000&page=1" }),
  });

  // --- Inicialización de datos ---
  useEffect(() => {
    if (!supplier && !isEdit) return;
    setSupplierDataState({
      id: supplier?.id || 0,
      document_type: supplier?.document_type || 0,
      document_number: supplier?.document_number || "",
      name: supplier?.name || "",
      lastnames: supplier?.lastnames || "",
      email: supplier?.email || "",
      phone: supplier?.phone || "",
      address: supplier?.address || "",
      district_ids: supplier?.district_ids || [],
      product_ids: supplier?.product_ids || [],
      is_credit: supplier?.is_credit ?? false,
      dispatch_time: supplier?.dispatch_time || "",
      status: supplier?.status !== undefined ? Boolean(supplier.status) : true,
    });
  }, [supplier, isEdit]);

  // --- Formik ---
  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: supplierDataState ?? supplierCreateInitValues,
    validationSchema: supplierCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSelectField(notificationService, values)) return;
      setLoading(true);

      try {
        if (isEdit) {
          await update({ payload: values as IUpdateModuleRequest });
          notificationService.success("Proveedor actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Proveedor creado con éxito");
        }

        navigate("/admin/proveedores");
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  // --- Longitud del número de documento según tipo ---
  useEffect(() => {
    if (formik.values.document_type == 1) setLengthDocumentType({ max: 8, min: 8 }); // DNI
    if (formik.values.document_type == 2) setLengthDocumentType({ max: 9, min: 6 }); // Pasaporte
    if (formik.values.document_type == 3) setLengthDocumentType({ max: 12, min: 9 }); // Carné de Extranjería (9-12 dígitos)
    if (formik.values.document_type == 6) setLengthDocumentType({ max: 11, min: 11 }); // RUC
  }, [formik.values.document_type]);

  // --- Handlers ---
  const handleCancel = () => {
    formik.resetForm();
    if (!isEdit) formik.setFieldValue("status", true);
    navigate("/admin/proveedores");
  };

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">{isEdit ? "Editar Proveedor" : "Crear Proveedor"}</h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              <SelectField
                id="document_type"
                name="document_type"
                label="Tipo de Documento"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  type_document?.map((doc) => ({
                    value: doc.value.toString(),
                    label: doc.name,
                  })) || []
                }
              />
              <InputField
                id="document_number"
                name="document_number"
                label="Número de Documento"
                placeholder="Ingresa tu documento"
                colClass="col-md-6"
                formik={formik}
                onKeyPress={(event) => validateNumberKey(event, lengthDocumentType.max)}
                required
                minLength={lengthDocumentType.min}
                maxLength={lengthDocumentType.max}
                type="number"
                disabled={formik.values.document_type == 0}
              />
              <InputField
                id="name"
                name="name"
                label="Nombre"
                placeholder="Ingresa el nombre"
                colClass="col-md-6"
                formik={formik}
              />
              <InputField
                id="lastnames"
                name="lastnames"
                label="Apellidos"
                placeholder="Ingresa los apellidos"
                colClass="col-md-6"
                formik={formik}
              />
              <InputField
                id="email"
                name="email"
                label="Email"
                placeholder="Ingresa el correo electrónico"
                colClass="col-md-6"
                formik={formik}
              />
              <InputField
                id="phone"
                name="phone"
                label="Teléfono"
                placeholder="Ingresa el número de teléfono"
                colClass="col-md-6"
                formik={formik}
              />
              <TextAreaField
                id="address"
                name="address"
                label="Dirección"
                placeholder="Ingresa la dirección"
                formik={formik}
                colClass="col-md-12"
                height="100px"
              />
              <SelectMultiple
                name="district_ids"
                label="Distritos de Operación"
                options={
                  districts?.map((district) => ({
                    value: district.value.toString(),
                    name: district.name,
                  })) || []
                }
                IsMultiple={true}
                formik={formik}
                className="col-md-12"
              />
              <SelectMultiple
                name="product_ids"
                label="Productos"
                options={
                  productsData?.data?.map((product) => ({
                    value: product.id.toString(),
                    name: product.name || "",
                  })) || []
                }
                IsMultiple={true}
                formik={formik}
                className="col-md-12"
              />
              <InputField
                id="dispatch_time"
                name="dispatch_time"
                label="Tiempo de Atención"
                placeholder="Ej: 24h, 48h, 2-3 días, Inmediato"
                colClass="col-md-6"
                formik={formik}
                maxLength={50}
              />
              <div className="col-md-6">
                <div className="form-check form-switch form-check-custom form-check-solid">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="is_credit"
                    checked={formik.values.is_credit ?? false}
                    onChange={(e) => formik.setFieldValue("is_credit", e.target.checked)}
                  />
                  <label className="form-check-label fw-bold text-muted" htmlFor="is_credit">
                    Ofrece Crédito
                  </label>
                </div>
              </div>
              <CheckboxGroup
                name="status"
                selectedValue={isEdit ? (formik.values.status ? 1 : 0) : 1}
                onChange={(value) => formik.setFieldValue("status", value === 1)}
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

          <FormFooter isEdit={isEdit} handleCancel={handleCancel} loading={loading} formik={formik} />
        </form>
      </div>
    </div>
  );
};
