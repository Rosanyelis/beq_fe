import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  transactionCreateInitValues,
  TransactionType,
  TransactionCategory,
} from "../../../../../../domain/models/finance/transaction/ModuleModel";
import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/finance/transaction/create";
import { getById } from "../../../../../../application/useCases/finance/transaction/getById";
import { update } from "../../../../../../application/useCases/finance/transaction/update";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, SelectField, TextAreaField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";

interface Props {}

export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [transactionDataState, setTransactionDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    transactionCreateInitValues
  );
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: transaction } = useQuery({
    queryKey: ["transaction-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  useEffect(() => {
    if (!transaction && !isEdit) {
      const today = new Date();
      const dateStr = today.toISOString().split("T")[0];
      setTransactionDataState({
        ...transactionCreateInitValues,
        date: dateStr,
      });
      return;
    }
    if (transaction) {
      const dateValue = transaction.date
        ? new Date(transaction.date).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0];
      setTransactionDataState({
        id: transaction.id || 0,
        type: transaction.type || TransactionType.INGRESO,
        category: transaction.category || TransactionCategory.VENTAS,
        amount: transaction.amount || 0,
        date: dateValue,
        description: transaction.description || "",
        reference: transaction.reference || "",
        payment_method: transaction.payment_method || "",
        related_id: transaction.related_id,
        related_type: transaction.related_type,
      });
    }
  }, [transaction, isEdit]);

  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: transactionDataState,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const submitValues = {
          ...values,
          date: values.date ? new Date(values.date).toISOString() : new Date().toISOString(),
        };
        if (isEdit) {
          await update(submitValues as IUpdateModuleRequest);
          notificationService.success("Transacción actualizada correctamente");
        } else {
          await create(submitValues as ICreateModuleRequest);
          notificationService.success("Transacción creada correctamente");
        }
        navigate("/admin/finanzas/transacciones");
      } catch (error) {
        const errorMessage = managerErrors(error as AxiosError);
        notificationService.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    navigate("/admin/finanzas/transacciones");
  };

  const transactionTypeOptions = Object.values(TransactionType).map((type) => ({
    value: type,
    label: type,
  }));

  const transactionCategoryOptions = Object.values(TransactionCategory).map((category) => ({
    value: category,
    label: category,
  }));

  return (
    <form onSubmit={formik.handleSubmit} className="form">
      <div className="card-body border-top p-9">
        <div className="row mb-6">
          <SelectField
            id="type"
            label="Tipo"
            name="type"
            options={transactionTypeOptions}
            formik={formik}
            required
          />
        </div>

        <div className="row mb-6">
          <SelectField
            id="category"
            label="Categoría"
            name="category"
            options={transactionCategoryOptions}
            formik={formik}
            required
          />
        </div>

        <div className="row mb-6">
          <InputField
            id="amount"
            label="Monto"
            name="amount"
            type="number"
            formik={formik}
            required
          />
        </div>

        <div className="row mb-6">
          <InputField
            id="date"
            label="Fecha"
            name="date"
            type="date"
            formik={formik}
            onChange={(e) => {
              const dateValue = e.target.value;
              if (dateValue) {
                formik.setFieldValue("date", dateValue);
              }
            }}
            required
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
          <InputField
            id="payment_method"
            label="Método de Pago"
            name="payment_method"
            formik={formik}
          />
        </div>
      </div>

      <FormFooter loading={loading} formik={formik} handleCancel={handleCancel} isEdit={isEdit} />
    </form>
  );
};

