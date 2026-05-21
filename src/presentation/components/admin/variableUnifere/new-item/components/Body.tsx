import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  TABLE_OPTIONS,
  variableUnifereCreateInitValues,
} from "../../../../../../domain/models/admin/variableUnifere/ModuleModel";

import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/admin/variableUnifere/create";
import { getById } from "../../../../../../application/useCases/admin/variableUnifere/getById";
import { update } from "../../../../../../application/useCases/admin/variableUnifere/update";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";
import { validateNumberKey } from "../../../../../../../utils/inputValidators";
import { variableUnifereCreateSchema } from "../schema/variableUnifereCreateSchema";

interface Props {}

const validateSelectField = (
  notificationService: NotificationService,
  values: ICreateModuleRequest | IUpdateModuleRequest
) => {
  if (!values.table_name || values.table_name === "") {
    notificationService.error("El nombre de tabla es obligatorio");
    return false;
  }
  return true;
};



export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { notificationService } = useAlertContext();
  const [formDataState, setFormDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    variableUnifereCreateInitValues
  );
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const tableName = searchParams.get("table_name") || formDataState.table_name || "";

  // --- Queries ---
  const { data: record } = useQuery({
    queryKey: ["variableUnifere-details", id, tableName],
    queryFn: () => getById({ id: Number(id)!, table_name: tableName }),
    enabled: !!id && !!tableName,
  });

  // --- Inicialización de datos ---
  useEffect(() => {
    if (!record && !isEdit) {
      // Si hay table_name en la URL, establecerlo en el estado inicial
      const urlTableName = searchParams.get("table_name");
      if (urlTableName) {
        setFormDataState({
          ...variableUnifereCreateInitValues,
          table_name: urlTableName,
        });
      } else {
        // Si no hay table_name en la URL, usar el valor por defecto
        const defaultTable = TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model") || TABLE_OPTIONS[TABLE_OPTIONS.length - 1];
        setFormDataState({
          ...variableUnifereCreateInitValues,
          table_name: defaultTable.value,
        });
      }
      return;
    }
    if (record && isEdit && record.data) {
      const recordData = record.data;
      setFormDataState({
        id: recordData.id || 0,
        table_name: recordData.table_name || tableName || "",
        name: recordData.name || "",
        description: recordData.description || "",
        prefix_id: recordData.prefix_id,
        ref1: recordData.ref1 || "",
        ref2: recordData.ref2 || "",
      });
    }
  }, [record, isEdit, tableName, searchParams]);

  // --- Formik ---
  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: formDataState ?? variableUnifereCreateInitValues,
    validationSchema: variableUnifereCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSelectField(notificationService, values)) return;
      setLoading(true);

      try {
        if (isEdit) {
          await update({ 
            payload: {
              id: Number(id)!,
              table_name: values.table_name,
              name: values.name,
              description: values.description,
              prefix_id: values.prefix_id,
              ref1: values.ref1,
              ref2: values.ref2,
            } as IUpdateModuleRequest
          });
          notificationService.success("Registro actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Registro creado con éxito");
        }

        // Asegurarse de que siempre se use el table_name del formulario al navegar
        const tableNameToNavigate = values.table_name || tableName || TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model")?.value || TABLE_OPTIONS[TABLE_OPTIONS.length - 1].value;
        navigate(`/admin/variables-unifere?table_name=${tableNameToNavigate}`);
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
    // Usar el table_name del formulario, de la URL, o el valor por defecto
    const currentTableName = formik.values.table_name || tableName || TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model")?.value || TABLE_OPTIONS[TABLE_OPTIONS.length - 1].value;
    navigate(`/admin/variables-unifere?table_name=${currentTableName}`);
  };

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">{isEdit ? "Editar Registro" : "Crear Registro"}</h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              <SelectField
                id="table_name"
                name="table_name"
                label="Tipo de Tabla"
                formik={formik}
                colClass="col-md-12"
                required
                disabled={isEdit}
                options={TABLE_OPTIONS.map((option) => ({
                  value: option.value,
                  label: option.name,
                }))}
              />
              <InputField
                id="name"
                name="name"
                label="Nombre"
                placeholder="Ingresa el nombre (2-255 caracteres)"
                colClass="col-md-6"
                formik={formik}
                required
              />
              <InputField
                id="description"
                name="description"
                label="Descripción"
                placeholder="Ingresa la descripción (opcional, max 1000 caracteres)"
                colClass="col-md-6"
                formik={formik}
                type="textarea"
              />
              {/* <InputField
                id="prefix_id"
                name="prefix_id"
                label="ID de Prefijo"
                placeholder="Ingresa el ID de prefijo (opcional, >= 0)"
                colClass="col-md-6"
                formik={formik}
                type="number"
                onKeyPress={(event) => validateNumberKey(event, 10)}
              /> */}
              <InputField
                id="ref1"
                name="ref1"
                label="Referencia 1"
                placeholder="Ingresa la referencia 1 (opcional, max 255 caracteres)"
                colClass="col-md-6"
                formik={formik}
              />
              <InputField
                id="ref2"
                name="ref2"
                label="Referencia 2"
                placeholder="Ingresa la referencia 2 (opcional, max 255 caracteres)"
                colClass="col-md-6"
                formik={formik}
              />
            </div>
          </div>

          <FormFooter isEdit={isEdit} handleCancel={handleCancel} loading={loading} formik={formik} />
        </form>
      </div>
    </div>
  );
};
