import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  debtCreateInitValues,
  DebtType,
  DebtStatus,
  RelatedType,
} from "../../../../../../domain/models/finance/debt/ModuleModel";
import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/finance/debt/create";
import { getById } from "../../../../../../application/useCases/finance/debt/getById";
import { update } from "../../../../../../application/useCases/finance/debt/update";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField, TextAreaField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";

interface Props {}

export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [debtDataState, setDebtDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    debtCreateInitValues
  );
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: debt } = useQuery({
    queryKey: ["debt-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  useEffect(() => {
    if (!debt && !isEdit) {
      setDebtDataState(debtCreateInitValues);
      return;
    }
    if (debt) {
      const dueDate = debt.due_date ? new Date(debt.due_date).toISOString().split("T")[0] : undefined;
      setDebtDataState({
        id: debt.id || 0,
        type: debt.type || DebtType.PROVEEDOR,
        status: debt.status || DebtStatus.PENDIENTE,
        total_amount: debt.total_amount || 0,
        paid_amount: debt.paid_amount || 0,
        remaining_amount: debt.remaining_amount,
        description: debt.description || "",
        related_id: debt.related_id,
        related_type: debt.related_type,
        due_date: dueDate,
        payment_date: debt.payment_date,
        reference: debt.reference || "",
      });
    }
  }, [debt, isEdit]);

  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: debtDataState,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const submitValues = {
          ...values,
          due_date: values.due_date ? new Date(values.due_date).toISOString() : undefined,
        };
        if (isEdit) {
          await update(submitValues as IUpdateModuleRequest);
          notificationService.success("Deuda actualizada correctamente");
        } else {
          await create(submitValues as ICreateModuleRequest);
          notificationService.success("Deuda creada correctamente");
        }
        navigate("/admin/finanzas/deudas");
      } catch (error) {
        const errorMessage = managerErrors(error as AxiosError);
        notificationService.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    navigate("/admin/finanzas/deudas");
  };

  const debtTypeOptions = Object.values(DebtType).map((type) => ({
    value: type,
    label: type,
  }));

  const debtStatusOptions = Object.values(DebtStatus).map((status) => ({
    value: status,
    label: status,
  }));

  const relatedTypeOptions = Object.values(RelatedType).map((type) => ({
    value: type,
    label: type,
  }));

  return (
    <form onSubmit={formik.handleSubmit} className="form">
      <div className="card-body border-top p-9">
        <div className="row mb-6">
          <SelectField
            id="type"
            label="Tipo"
            name="type"
            options={debtTypeOptions}
            formik={formik}
            required
          />
        </div>

        {isEdit && (
          <div className="row mb-6">
            <SelectField
              id="status"
              label="Estado"
              name="status"
              options={debtStatusOptions}
              formik={formik}
            />
          </div>
        )}

        <div className="row mb-6">
          <InputField
            id="total_amount"
            label="Monto Total"
            name="total_amount"
            type="number"
            formik={formik}
            required
          />
        </div>

        {isEdit && (
          <div className="row mb-6">
            <InputField
              id="paid_amount"
              label="Monto Pagado"
              name="paid_amount"
              type="number"
              formik={formik}
            />
          </div>
        )}

        <div className="row mb-6">
          <InputField
            id="due_date"
            label="Fecha de Vencimiento"
            name="due_date"
            type="date"
            formik={formik}
            onChange={(e) => {
              const dateValue = e.target.value;
              if (dateValue) {
                formik.setFieldValue("due_date", dateValue);
              }
            }}
          />
        </div>

        <div className="row mb-6">
          <TextAreaField
            id="description"
            label="Descripción"
            name="description"
            formik={formik}
          />
        </div>

        <div className="row mb-6">
          <InputField
            id="reference"
            label="Referencia"
            name="reference"
            formik={formik}
          />
        </div>

        <div className="row mb-6">
          <SelectField
            id="related_type"
            label="Tipo de Relación"
            name="related_type"
            options={relatedTypeOptions}
            formik={formik}
          />
        </div>

        <div className="row mb-6">
          <InputField
            id="related_id"
            label="ID Relacionado"
            name="related_id"
            type="number"
            formik={formik}
          />
        </div>
      </div>

      <FormFooter loading={loading} formik={formik} handleCancel={handleCancel} isEdit={isEdit} />
    </form>
  );
};

