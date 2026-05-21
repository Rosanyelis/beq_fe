import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useFormik } from "formik";
import { FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  fundCreateInitValues,
} from "../../../../../../domain/models/finance/fund/ModuleModel";
import { managerErrors } from "../../../../../../../utils/managerErrors";
import { NotificationService } from "../../../../../../application/services/shared";
import { create } from "../../../../../../application/useCases/finance/fund/create";
import { getById } from "../../../../../../application/useCases/finance/fund/getById";
import { update } from "../../../../../../application/useCases/finance/fund/update";
import { useAlertContext } from "../../../../../hooks/shared/useAlertContext";
import { InputField, TextAreaField } from "../../../../shared";
import FormFooter from "../../../../shared/FormFooter";

interface Props {}

export const Body: FC<Props> = () => {
  const { id } = useParams<{ id: string }>();
  const { notificationService } = useAlertContext();
  const [fundDataState, setFundDataState] = useState<ICreateModuleRequest | IUpdateModuleRequest>(
    fundCreateInitValues
  );
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: fund } = useQuery({
    queryKey: ["fund-details", id],
    queryFn: () => getById({ id: Number(id)! }),
    enabled: !!id,
  });

  useEffect(() => {
    if (!fund && !isEdit) {
      setFundDataState(fundCreateInitValues);
      return;
    }
    if (fund) {
      setFundDataState({
        id: fund.id || 0,
        name: fund.name || "",
        description: fund.description || "",
        initial_amount: fund.initial_amount || 0,
        current_amount: fund.current_amount,
      });
    }
  }, [fund, isEdit]);

  const formik = useFormik<ICreateModuleRequest | IUpdateModuleRequest>({
    initialValues: fundDataState,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        if (isEdit) {
          await update(values as IUpdateModuleRequest);
          notificationService.success("Fondo actualizado correctamente");
        } else {
          await create(values as ICreateModuleRequest);
          notificationService.success("Fondo creado correctamente");
        }
        navigate("/admin/finanzas/fondos");
      } catch (error) {
        const errorMessage = managerErrors(error as AxiosError);
        notificationService.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    navigate("/admin/finanzas/fondos");
  };

  return (
    <form onSubmit={formik.handleSubmit} className="form">
      <div className="card-body border-top p-9">
        <div className="row mb-6">
          <InputField
            id="name"
            label="Nombre"
            name="name"
            formik={formik}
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
            id="initial_amount"
            label="Monto Inicial"
            name="initial_amount"
            type="number"
            formik={formik}
            required
          />
        </div>
      </div>

      <FormFooter loading={loading} formik={formik} handleCancel={handleCancel} isEdit={isEdit} />
    </form>
  );
};

