import { ID, Response } from "../../../_metronic/helpers";
import * as Yup from "yup";

export type Role = {
  id: ID;
  name: string;
 
};

export type RolesQueryResponse = Response<{rows: Role[]}>;

export interface RolePayload {
  Role: Role;
}

export interface IRoleCreate {
  id: ID;
  name: string;
}

export const roleCreateInitValue: IRoleCreate = {
  id: undefined,
  name: "",
};

export const rolDetailsSchema = Yup.object().shape({
  Role: Yup.object().shape({
    Name: Yup.string()
      .required("El nombre es obligatorio")
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(50, "El nombre no puede exceder los 50 caracteres")
      .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre solo puede contener letras"),
    Description: Yup.string()
      .min(5, "La descripción debe tener al menos 5 caracteres")
      .max(200, "La descripción no puede exceder los 200 caracteres"),
  }),
});
