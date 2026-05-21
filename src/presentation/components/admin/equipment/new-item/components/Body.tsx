import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { getAll } from "../../../../../../application/useCases/admin/client/getAll";
import { create } from "../../../../../../application/useCases/admin/equipment/create";
import { getById } from "../../../../../../application/useCases/admin/equipment/getById";
import { update } from "../../../../../../application/useCases/admin/equipment/update";
import VR from "../../../../../../application/useCases/general/general";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  equipmentCreateInitValues,
} from "../../../../../../domain/models/admin/equipment/ModuleModel";
import { IFilterState } from "../../../../../../domain/models/generalModel";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";
import { AutoCompleteInput } from "../../../../shared/usePrimary/AutoCompleteInput";
import { CheckboxGroup } from "../../../../shared/usePrimary/CheckboxGroup";

interface Props {
  isModal?: boolean;
  setShowModalEquipmen?: (show: boolean) => void;
}

const validateSelects = (
  notificationService: NotificationService,
  values: ICreateModuleRequest | IUpdateModuleRequest
) => {
  if (!values.client_id) {
    notificationService.error("El cliente es obligatorio");
    return false;
  }
  if (!values.equipment_type_id) {
    notificationService.error("El tipo de equipo es obligatorio");
    return false;
  }
  if (!values.brand_id) {
    notificationService.error("La marca es obligatoria");
    return false;
  }
  if (!values.model_id) {
    notificationService.error("El modelo es obligatorio");
    return false;
  }
  return true;
};

export const Body: FC<Props> = ({ isModal = false, setShowModalEquipmen }) => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [formState, setFormState] = useState<
    ICreateModuleRequest | IUpdateModuleRequest
  >(equipmentCreateInitValues);
  const [loading, setLoading] = useState(false);

  const [client_id, setClientId] = useState<IFilterState>({
    value: null,
    name: "",
  });
  const [equipment_type_id, setEquipmentTypeId] = useState<IFilterState>({
    value: null,
    name: "",
  });
  const [brand_id, setBrandId] = useState<IFilterState>({
    value: null,
    name: "",
  });
  const [model_id, setModelId] = useState<IFilterState>({
    value: null,
    name: "",
  });
  // Si viene setShowModalEquipmen, está en modo crear (no editar)
  const isEdit = setShowModalEquipmen ? false : Boolean(id);
  const navigate = useNavigate();

  // Datos del equipo en edición
  const { data: equipment } = useQuery({
    queryKey: ["equipment-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  // Listas para selects
  const { data: status } = useQuery({
    queryKey: ["status"],
    queryFn: () => VR.getActiveStatusListUseCase(false),
  });
  const { data: clients } = useQuery({
    queryKey: ["clients-select"],
    queryFn: () => getAll({ query: "isActive=true" }),
  });
  const { data: brands } = useQuery({
    queryKey: ["brands-select"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_brand"),
  });
  const { data: models } = useQuery({
    queryKey: ["models-select"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_model"),
  });
  const { data: categories } = useQuery({
    queryKey: ["categories-select"],
    queryFn: () =>
      VR.getVariableUnifereListUseCase("admin_type_category_product"),
  });
  // Inicialización en edición
  useEffect(() => {
    if (!equipment && !isEdit) return;
    setClientId({
      value: equipment?.client_id || 0,
      name:
        clients?.data?.find((c) => c.id === equipment?.client_id)?.name || "",
    });
    setEquipmentTypeId({
      value: equipment?.equipment_type_id || 0,
      name:
        categories?.find((c) => c.value === equipment?.equipment_type_id)
          ?.name || "",
    });
    setBrandId({
      value: equipment?.brand_id || 0,
      name: brands?.find((b) => b.value === equipment?.brand_id)?.name || "",
    });
    setModelId({
      value: equipment?.model_id || 0,
      name: models?.find((m) => m.value === equipment?.model_id)?.name || "",
    });

    setFormState({
      id: equipment?.id || 0,
      equipment_type_id: equipment?.equipment_type_id || 0,
      brand_id: equipment?.brand_id || 0,
      client_id: equipment?.client_id || 0,
      serial_code: equipment?.serial_code || "",
      status: equipment?.status ?? true,
      model_id: equipment?.model_id || 0,
    });
  }, [equipment, isEdit]);


  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: formState ?? equipmentCreateInitValues,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSelects(notificationService, values)) return;
      setLoading(true);
      try {
        if (isEdit) {
          await update({ payload: values as IUpdateModuleRequest });
          notificationService.success("Equipo actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Equipo creado con éxito");
        }
        if (!isModal) {
          navigate("/admin/equipos");
        } else if(setShowModalEquipmen){
          setShowModalEquipmen(false);
        }
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    navigate("/admin/equipos");
  };

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">
            {isEdit ? "Editar Equipo" : "Crear Equipo"}
          </h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              <AutoCompleteInput
                label="Cliente"
                options={
                  clients?.data?.map((c) => ({
                    value: c.id.toString(),
                    name:
                      `${c.name} ${c.lastnames} - ${c.document_type_name} ${c.document_number}` ||
                      "",
                  })) || []
                }
                value={client_id}
                onChange={(value: any) => {
                  console.log(value, "value");
                  setClientId(value);
                  formik.setFieldValue("client_id", value?.value);
                }}
                className="col-md-6"
                required
              />

              <AutoCompleteInput
                label="Tipo de Equipo"
                options={
                  categories?.map((c) => ({
                    value: c.value,
                    name: c.name,
                  })) || []
                }
                value={equipment_type_id}
                onChange={(value: any) => {
                  console.log(value, "value");
                  setEquipmentTypeId(value);
                  formik.setFieldValue("equipment_type_id", value?.value);
                }}
                className="col-md-6"
                required
              />

              <AutoCompleteInput
                label="Marca"
                value={brand_id}
                onChange={(value: any) => {
                  console.log(value, "value");
                  setBrandId(value);
                  formik.setFieldValue("brand_id", value?.value);
                }}
                className="col-md-6"
                options={
                  brands?.map((b) => ({
                    value: b.value.toString(),
                    name: b.name,
                  })) || []
                }
                required
              />
              <AutoCompleteInput
                label="Modelo"
                value={model_id}
                onChange={(value: any) => {
                  console.log(value, "value");
                  setModelId(value);
                  formik.setFieldValue("model_id", value?.value);
                }}
                className="col-md-6"
                options={
                  models?.map((m) => ({
                    value: m.value.toString(),
                    name: m.name,
                  })) || []
                }
                required
              />

              <InputField
                id="serial_code"
                name="serial_code"
                label="Código de Serie"
                placeholder="Ingresa el código de serie"
                colClass="col-md-6"
                formik={formik}
                required
              />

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
          <FormFooter
            isEdit={isEdit}
            handleCancel={handleCancel}
            loading={loading}
            formik={formik}
            isModal={isModal}
          />
        </form>
      </div>
    </div>
  );
};
