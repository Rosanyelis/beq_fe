import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useFormik } from 'formik';
import { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { allowLettersAndSpaces, validateNumberKey } from '../../../../../../../../utils/inputValidators';
import { getAdultDateLimit } from '../../../../../../../../utils/limitAge';
import { managerErrors } from '../../../../../../../../utils/managerErrors';
import { NotificationService } from '../../../../../../../application/services/shared';
import VR from '../../../../../../../application/useCases/general/general';
import { getRoles } from '../../../../../../../application/useCases/security/role';
import { create } from '../../../../../../../application/useCases/security/user/create';
import { getById } from '../../../../../../../application/useCases/security/user/getById';
import { update } from '../../../../../../../application/useCases/security/user/update';
import { ICreateModuleRequest, IUpdateModuleRequest, userCreateInitValues } from '../../../../../../../domain/models/security/user/userModel';
import { useAlertContext } from '../../../../../../hooks/shared/useAlertContext';
import FormFooter from '../../../../../shared/FormFooter';
import { InputField } from '../../../../../shared/InputField';
import { SelectField } from '../../../../../shared/SelectField';
import { DatePickerFieldText } from '../../../../../shared/usePrimary/DatePickerFieldText';
import { userCreateSchema } from '../../schema/userCreateSchema';
import { CheckboxGroup } from '../../../../../shared/usePrimary/CheckboxGroup';

interface Props {}
const validateSelectField = (notificationService: NotificationService, values: ICreateModuleRequest | IUpdateModuleRequest) => {
  if (values.document_type == 0) {
    notificationService.error("El tipo de documento es obligatorio");
    return false;
  }
  if (values.gender == 0) {
    notificationService.error("El género es obligatorio");
    return false;
  }
  if (values.roleIds == 0) {
    notificationService.error("El rol es obligatorio");
    return false;
  }
  return true;
};
export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [userDataState, setUserDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(userCreateInitValues);
  const [loading, setLoading] = useState(false);
  const [lengthDocumentType, setLengthDocumentType] = useState({
    max: 0,
    min: 0,
  });
  const { data: status } = useQuery({
    queryKey: ["status"],
    queryFn: () => VR.getActiveStatusListUseCase(false),
  });

  const isEdit = Boolean(id);

  const { data: user } = useQuery({
    queryKey: ["user-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  const { data: type_document } = useQuery({
    queryKey: ["type_document"],
    queryFn: () => VR.getGeneralVariablesUseCase({ category: "type_document" }),
  });

  const { data: type_gender } = useQuery({
    queryKey: ["type_gender"],
    queryFn: () => VR.getGeneralVariablesUseCase({ category: "type_gender" }),
  });

  const { data: roles } = useQuery({
    queryKey: ["roles"],
    queryFn: () => getRoles("status=true"),
  });

  const navigate = useNavigate();



  useEffect(() => {
    if (!user && !isEdit) return;
    setUserDataState({
      id: user?.id || 0,
      name: user?.name || "",
      paternal_lastname: user?.paternal_lastname || "",
      maternal_lastname: user?.maternal_lastname || "",
      document_type: user?.document_type || 0,
      document_number: user?.document_number || "",
      date_of_birth: user?.date_of_birth || "",
      phone_number: user?.phone_number || "",
      direction: user?.direction || "",
      email: user?.email || "",
      status: Number(user?.status) || 1,
      roleIds: user?.roleIds || 0,
      gender: user?.gender || 0,
    });
  }, [user, isEdit]);

  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: userDataState ?? userCreateInitValues,
    validationSchema: userCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!validateSelectField(notificationService, values)) return;
      setLoading(true);

      try {
        if (isEdit) {
          await update({ payload: values as IUpdateModuleRequest });
          toast.success("Usuario actualizado con éxito");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Usuario creado con éxito");
        }

        navigate("/seguridad/usuarios");
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    console.log("formik.values document_type", formik.values.document_type);
    if (formik.values.document_type == 1) {
      console.log("entre al dni");
      setLengthDocumentType({
        max: 8,
        min: 8,
      });
    }
    if (formik.values.document_type == 2) {
      console.log("entre al passaporte");
      setLengthDocumentType({
        max: 6,
        min: 9,
      });
    }

    if (formik.values.document_type == 3) {
      console.log("entre al carnet de identidad");
      setLengthDocumentType({
        max: 9,
        min: 9,
      });
    }
    if (formik.values.document_type == 6) {
      console.log("entre al ruc");
      setLengthDocumentType((prev) => ({
        ...prev,
        max: 11,
        min: 11,
      }));
    }
  }, [formik.values.document_type]);

  const handleCancel = () => {
    formik.resetForm();
    CheckRole();
    navigate("/seguridad/usuarios");
  };
  const CheckRole = () => {
    if (!isEdit) {
      formik.setFieldValue("status", 1);
    }
  };

  useEffect(() => {
    CheckRole();
  }, [isEdit]);

  return (
    <div className="card ">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">{isEdit ? "Editar Usuario" : "Crear Usuario"}</h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            {/* <ImageUploadField
              label="Foto de perfil"
              name="User.ImageAttachmentUrl"
              value={formik.values.User.ImageAttachmentUrl}
              onChange={(value) => formik.setFieldValue("User.ImageAttachmentUrl", value)}
              onClear={() => formik.setFieldValue("User.ImageAttachmentUrl", "")}
              id={id}
              entity="users"
            /> */}

            <div className="row g-6">
              <SelectField
                id="document_type"
                name="document_type"
                label="Tipo de Documento"
                formik={formik}
                colClass="col-md-6"
                required
                onChange={(value) => {
                  formik.setFieldValue("document_number", "");
                }}
                options={
                  type_document?.map((documentType) => ({
                    value: documentType.value.toString(),
                    label: documentType.name,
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
                required
                onKeyPress={(event) => validateNumberKey(event, lengthDocumentType.max)}
                minLength={lengthDocumentType.min}
                maxLength={lengthDocumentType.max}
                type="number"
                disabled={formik.values.document_type == 0}
              />
              <InputField
                id="name"
                name="name"
                label="Nombre"
                placeholder="Ingresa tu nombre"
                colClass="col-md-6"
                formik={formik}
                required
                onKeyPress={allowLettersAndSpaces}
              />

              <InputField
                id="paternal_lastname"
                name="paternal_lastname"
                label="Apellido Paterno"
                placeholder="Ingresa tu apellido paterno"
                colClass="col-md-6"
                formik={formik}
                required={true}
                onKeyPress={allowLettersAndSpaces}
              />
              <InputField
                id="maternal_lastname"
                name="maternal_lastname"
                label="Apellido Materno"
                placeholder="Ingresa tu apellido materno"
                colClass="col-md-6"
                formik={formik}
                required={true}
                onKeyPress={allowLettersAndSpaces}
              />
              <InputField
                id="email"
                name="email"
                label="Email"
                placeholder="Ingresa tu email"
                colClass="col-md-6"
                formik={formik}
                required={true}
              />
              <DatePickerFieldText
                label="Fecha de Nacimiento"
                name="date_of_birth"
                formik={formik}
                required
                maxDate={getAdultDateLimit(18)}
              />

              <InputField
                id="phone_number"
                name="phone_number"
                label="Número de Teléfono"
                placeholder="Ingresa tu número de teléfono"
                colClass="col-md-6"
                formik={formik}
                required
              />
              <InputField
                id="direction"
                name="direction"
                label="Dirección"
                placeholder="Ingresa tu dirección"
                colClass="col-md-6"
                formik={formik}
                required
              />

              <SelectField
                id="roleIds"
                name="roleIds"
                label="Rol"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  roles?.map((role) => ({
                    value: role.id?.toString(),
                    label: role.name,
                  })) || []
                }
              />

              <SelectField
                id="gender"
                name="gender"
                label="Género"
                formik={formik}
                colClass="col-md-6"
                required
                options={
                  type_gender?.map((gender) => ({
                    value: gender.value.toString(),
                    label: gender.name,
                  })) || []
                }
              />
              <CheckboxGroup
                name="status"
                selectedValue={isEdit ? Number(formik.values.status) : 1}
                onChange={(value) => formik.setFieldValue("status", value)}
                disabled={!isEdit}
                options={
                  status?.map((status) => ({
                    value: Number(status.value),
                    label: status.name,
                  })) || []
                }
                className="d-flex justify-content-around"
              />
            </div>
          </div>

          <FormFooter isEdit={isEdit} handleCancel={handleCancel} loading={loading} formik={formik} />
          {/* {user && (
            <Notice
              createdBy={user.CreatedByName}
              createdAt={user.CreatedAt}
              editedAt={user.LastModified}
              editedBy={user.LastModifiedByName}
            />
          )} */}
        </form>
      </div>
    </div>
  );
};
