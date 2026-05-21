import { ChangeEvent, FC, useEffect, useState } from "react";
import { Field, useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  serviceCreateInitValues,
} from "../../../../../../domain/models/admin/service/ModuleModel";
import { serviceCreateSchema } from "../schema/serviceCreateSchema";
import VR from "../../../../../../application/useCases/general/general";
import { NotificationService } from "../../../../../../application/services/shared";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { getById } from "../../../../../../application/useCases/admin/service/getById";
import { update } from "../../../../../../application/useCases/admin/service/update";
import { create } from "../../../../../../application/useCases/admin/service/create";
import { managerErrors } from "../../../../../../../utils/managerErrors";
import { InputField, SelectField, TextAreaField } from "../../../../shared";
import { CheckboxGroup } from "../../../../shared/usePrimary/CheckboxGroup";
import FormFooter from "../../../../shared/FormFooter";
import SelectMultiple from "../../../../shared/usePrimary/SelectMultiple";
import { getAll } from "../../../../../../application/useCases/admin/product/getAll";

interface Props {}

const validateSelectField = (
  notificationService: NotificationService,
  values: ICreateModuleRequest | IUpdateModuleRequest
) => {
  if (!values.category || values.category.trim() === "") {
    notificationService.error("La categoría es obligatoria");
    return false;
  }
  return true;
};

export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [serviceDataState, setServiceDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    serviceCreateInitValues
  );
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(id);
  const navigate = useNavigate();

  // --- Queries ---
  const { data: service } = useQuery({
    queryKey: ["service-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  const { data: status } = useQuery({
    queryKey: ["status"],
    queryFn: () => VR.getActiveStatusListUseCase(false),
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_category_service"),
  });

  const { data: products } = useQuery({
    queryKey: ["products"],
    queryFn: () => getAll({ query: "isActive=true&limit=10000&page=1" }),
  });

  // --- Carga de datos para edición ---
  useEffect(() => {
    if (!service && !isEdit) return;
    setServiceDataState({
      id: service?.id || 0,
      name: service?.name || "",
      category: service?.category || "",
      description: service?.description || "",
      price: service?.price || null,
      duration_minutes: service?.duration_minutes || undefined,
      status: Number(service?.status),
      //@ts-ignore porque el backend devuelve un string y el frontend espera un array (se requiere esta conversion)
      multiple_products: service?.multiple_products?.split(",")  || [],
    });
  }, [service, isEdit]);

  // --- Formik ---
  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: serviceDataState ?? serviceCreateInitValues,
    validationSchema: serviceCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSelectField(notificationService, values)) return;
      setLoading(true);

      try {
        if (isEdit) {
          await update({ payload: values as IUpdateModuleRequest });
          notificationService.success("Servicio actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Servicio creado con éxito");
        }
        navigate("/admin/servicios");
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    if (!isEdit) formik.setFieldValue("status", 1);
    navigate("/admin/servicios");
  };

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">{isEdit ? "Editar Servicio" : "Crear Servicio"}</h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              {/* Nombre del servicio */}
              <InputField
                id="name"
                name="name"
                label="Nombre del Servicio"
                placeholder="Ingresa el nombre del servicio"
                colClass="col-md-6"
                formik={formik}
                required
              />

              {/* Categoría (usa select si vienen desde backend) */}
              <SelectField
                id="category"
                name="category"
                label="Categoría"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  categories?.map((cat) => ({
                    value: cat.value.toString(),
                    label: cat.name,
                  })) || []
                }
              />

              {/* Descripción */}
              <TextAreaField
                id="description"
                name="description"
                label="Descripción"
                placeholder="Ingresa la descripción del servicio"
                colClass="col-md-12"
                formik={formik}
                required
              />

              {/* Precio */}
              <InputField
                id="price"
                name="price"
                label="Precio (S/)"
                placeholder="0.00"
                colClass="col-md-6"
                formik={formik}
                required
                type="number"
              />

              {/* Duración */}
              <InputField
                id="duration_minutes"
                name="duration_minutes"
                label="Duración (minutos)"
                placeholder="Duración en minutos"
                colClass="col-md-6"
                formik={formik}
                required
                type="number"
              />

              {/* <SelectMultiple
                name="multiple_products"
                label="¿Tiene múltiples productos?"
                options={products?.data?.map((product) => ({
                  value: product.id.toString(),
                  name: product.name,
                })) || []}
                IsMultiple={true}
                formik={formik}
                className="col-md-12 bg-gray-100"
              /> */}

             

              {/* Activo / Estado */}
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

          <FormFooter isEdit={isEdit} handleCancel={handleCancel} loading={loading} formik={formik} />
        </form>
      </div>
    </div>
  );
};
