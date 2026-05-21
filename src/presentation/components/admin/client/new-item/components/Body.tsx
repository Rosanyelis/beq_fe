import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  clientCreateInitValues,
} from "../../../../../../domain/models/admin/client/ModuleModel";
import { clientCreateSchema } from "../schema/clientCreateSchema";

import VR from "../../../../../../application/useCases/general/general";

import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/admin/client/create";
import { getById } from "../../../../../../application/useCases/admin/client/getById";
import { update } from "../../../../../../application/useCases/admin/client/update";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField } from "../../../../shared";
import { Checkbox } from "../../../../shared/Checkbox";
import FormFooter from "../../../../shared/FormFooter";
import { CheckboxGroup } from "../../../../shared/usePrimary/CheckboxGroup";
import { validateNumberKey } from "../../../../../../../utils/inputValidators";

interface Props {
  isModal?: boolean;
  setShowModalClient?: (show: boolean) => void;
}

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

export const Body: FC<Props> = ({ isModal, setShowModalClient }) => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [clientDataState, setClientDataState] = useState<
    ICreateModuleRequest | IUpdateModuleRequest
  >(clientCreateInitValues);
  const [loading, setLoading] = useState(false);
  const [lengthDocumentType, setLengthDocumentType] = useState({
    max: 0,
    min: 0,
  });

  // Si viene setShowModalClient, está en modo crear (no editar)
  const isEdit = setShowModalClient ? false : Boolean(id);
  const navigate = useNavigate();

  // --- Queries ---
  const { data: client } = useQuery({
    queryKey: ["client-details", id],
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
  const { data: vipStatus } = useQuery({
    queryKey: ["vipStatus"],
    queryFn: () => VR.getActiveVIPStatusListUseCase(),
  });

  const { data: sectors } = useQuery({
    queryKey: ["sectors"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_sector"),
  });

  const { data: sources } = useQuery({
    queryKey: ["sources"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_source"),
  });

  // --- Inicialización de datos ---
  useEffect(() => {
    if (!client && !isEdit) return;
    const initialData = {
      id: client?.id || 0,
      document_type: client?.document_type || 0,
      document_number: client?.document_number || "",
      name: client?.name || "",
      lastnames: client?.lastnames || "",
      email: client?.email || "",
      phone: client?.phone || "",
      status: client?.status ?? true,
      is_vip: client?.is_vip || false,
      is_lead: client?.is_lead || false,
      is_third_party: client?.is_third_party || false,
      sector_id: client?.sector_id ?? null,
      source_id: client?.source_id ?? null,
    };
    setClientDataState(initialData);
    // Actualizar formik con los valores iniciales
    Object.keys(initialData).forEach((key) => {
      formik.setFieldValue(key, initialData[key as keyof typeof initialData]);
    });
  }, [client, isEdit]);

  // --- Formik ---
  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: clientDataState ?? clientCreateInitValues,
    validationSchema: clientCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSelectField(notificationService, values)) return;
      setLoading(true);

      try {
        if (isEdit) {
          await update({ payload: values as IUpdateModuleRequest });
          notificationService.success("Cliente actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Cliente creado con éxito");
        }

        if (!isModal) {
          navigate("/admin/clientes");
        } else if (setShowModalClient) {
          setShowModalClient(false);
        }
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  // --- Longitud del número de documento según tipo ---
  useEffect(() => {
    if (formik.values.document_type == 1)
      setLengthDocumentType({ max: 8, min: 8 }); // DNI
    if (formik.values.document_type == 2)
      setLengthDocumentType({ max: 9, min: 6 }); // Pasaporte
    if (formik.values.document_type == 3)
      setLengthDocumentType({ max: 9, min: 9 }); // Carné
    if (formik.values.document_type == 6)
      setLengthDocumentType({ max: 11, min: 11 }); // RUC
  }, [formik.values.document_type]);

  // --- Handlers ---
  const handleCancel = () => {
    formik.resetForm();
    if (!isEdit) formik.setFieldValue("status", true);
    navigate("/admin/clientes");
  };

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">
            {isEdit ? "Editar Cliente" : "Crear Cliente"}
          </h1>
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
                onKeyPress={(event) =>
                  validateNumberKey(event, lengthDocumentType.max)
                }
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
              <SelectField
                id="sector_id"
                name="sector_id"
                label="Sector"
                formik={formik}
                colClass="col-md-6"
                onChange={(value) => {
                  formik.setFieldValue("sector_id", value === "" ? null : Number(value));
                }}
                options={[
                  { value: "", label: "Seleccione un sector" },
                  ...(sectors?.map((sector) => ({
                    value: sector.value.toString(),
                    label: sector.name,
                  })) || []),
                ]}
              />
              <SelectField
                id="source_id"
                name="source_id"
                label="Fuente de Origen"
                formik={formik}
                colClass="col-md-6"
                onChange={(value) => {
                  formik.setFieldValue("source_id", value === "" ? null : Number(value));
                }}
                options={[
                  { value: "", label: "Seleccione una fuente" },
                  ...(sources?.map((source) => ({
                    value: source.value.toString(),
                    label: source.name,
                  })) || []),
                ]}
              />
              <div className="col-md-12">
                <div className="d-flex flex-wrap gap-4">
                  <Checkbox
                    id="status"
                    name="status"
                    label="Activo"
                    checked={formik.values.status ?? true}
                    onChange={(checked) => formik.setFieldValue("status", checked)}
                  />
                  <Checkbox
                    id="is_vip"
                    name="is_vip"
                    label="Cliente VIP"
                    checked={formik.values.is_vip ?? false}
                    onChange={(checked) => formik.setFieldValue("is_vip", checked)}
                  />
                  <Checkbox
                    id="is_lead"
                    name="is_lead"
                    label="Es Lead"
                    checked={formik.values.is_lead ?? false}
                    onChange={(checked) => formik.setFieldValue("is_lead", checked)}
                  />
                  <Checkbox
                    id="is_third_party"
                    name="is_third_party"
                    label="Es Tercero"
                    checked={formik.values.is_third_party ?? false}
                    onChange={(checked) => formik.setFieldValue("is_third_party", checked)}
                  />
                </div>
              </div>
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
