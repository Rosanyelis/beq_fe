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
  // --- Inicialización de datos ---
  useEffect(() => {
    if (!client && !isEdit) return;
    setClientDataState({
      id: client?.id || 0,
      document_type: client?.document_type || 0,
      document_number: client?.document_number || "",
      name: client?.name || "",
      lastnames: client?.lastnames || "",
      email: client?.email || "",
      phone: client?.phone || "",
      status: client?.status,
      is_vip: client?.is_vip || false,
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
    if (!isEdit) formik.setFieldValue("status", 1);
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
                required
              />
              <InputField
                id="lastnames"
                name="lastnames"
                label="Apellidos"
                placeholder="Ingresa los apellidos"
                colClass="col-md-6"
                formik={formik}
                required
              />
              <InputField
                id="email"
                name="email"
                label="Email"
                placeholder="Ingresa el correo electrónico"
                colClass="col-md-6"
                formik={formik}
                required
              />
              <InputField
                id="phone"
                name="phone"
                label="Teléfono"
                placeholder="Ingresa el número de teléfono"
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
              <CheckboxGroup
                name="is_vip"
                selectedValue={isEdit ? Number(formik.values.is_vip) : 0}
                onChange={(value) => formik.setFieldValue("is_vip", value)}
                disabled={!isEdit}
                options={
                  vipStatus?.map((s) => ({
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
