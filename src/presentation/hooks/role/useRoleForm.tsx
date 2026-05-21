// src/presentation/hooks/security/useRoleForm.ts
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useFileUpload } from "../shared/useFileUpload";
import {
  IRoleCreate,
  roleCreateInitValue,
  rolDetailsSchema,
  Role,
} from "../../../domain/models/security/roleModel";
import {
  getRoleById,
  getRoles,
  updateRole,
  createRole,
} from "../../../application/useCases/security/role";
import { useAlertContext } from "../shared/useAlertContext";

const API_URL = import.meta.env.VITE_APP_HOMOLOGACION_API_URL;

export const useRoleForm = () => {
  // const { id } = useParams<{ id: string }>();
  // const isEdit = Boolean(id);
  // const [loading, setLoading] = useState(false);
  // const [data, setData] = useState<IRoleCreate>(roleCreateInitValue);
  // const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);

  // const { uploadFile } = useFileUpload();
  // const navigate = useNavigate();
  // const { notificationService } = useAlertContext();

  // const { data: role } = useQuery({
  //   queryKey: ["role-details", id],
  //   queryFn: () => getRoleById(id),
  //   enabled: !!id,
  // });

  // useEffect(() => {
  //   if (role && isEdit) {
  //     // setData({
  //     //   Role: {
  //     //     Id: role.Id,
  //     //     Name: role.Name || "",
  //     //     Description: role.Description || "",
  //     //     IsActive: role.IsActive || false,
  //     //     ImageAttachmentUrl: role.ImageAttachmentUrl,
  //     //     CreatedAt: role.CreatedAt,
  //     //     CreatedByName: role.CreatedByName,
  //     //     LastModified: role.LastModified,
  //     //     LastModifiedByName: role.LastModifiedByName,
  //     //     IdentityStatusId: role.IdentityStatusId,
  //     //   },
  //     });
  //   }
  // }, [role, isEdit]);

  // const fetchAllRoles = async () => {
  //   let allRoles: Role[] = [];
  //   let page = 1;
  //   let hasMore = true;

  //   while (hasMore) {
  //     const response = await getRoles(`page=${page}`);
  //     if (response.data?.length > 0) {
  //       allRoles = [...allRoles, ...response.data];
  //       page++;
  //     } else {
  //       hasMore = false;
  //     }
  //   }

  //   return allRoles;
  // };

  // const fetchLastRoleId = async () => {
  //   const roles = await fetchAllRoles();
  //   const lastRole = roles[roles.length - 1];
  //   return lastRole?.Id || null;
  // };

  // const formik = useFormik<IRoleCreate>({
  //   initialValues: data ?? roleCreateInitValue,
  //   validationSchema: rolDetailsSchema,
  //   enableReinitialize: true,
  //   onSubmit: async (values) => {
  //     try {
  //       setLoading(true);
  //       const payload = {
  //         Role: {
  //           ...values.Role,
  //         },
  //       };
  //       if (isEdit) {
  //         await updateRole(payload);
  //         notificationService.success("Rol actualizado con éxito");
  //       } else {
  //         await createRole(payload);
  //         const lastRoleId = await fetchLastRoleId();
  //         if (!lastRoleId)
  //           throw new Error("No se pudo obtener el ID del rol creado");

  //         // Subir imagen (opcional)
  //         if (selectedImageFile) {
  //           const entityUrl = `${API_URL}/roles/${lastRoleId}/attachment-image`;
  //           await uploadFile(entityUrl, selectedImageFile).catch((e) =>
  //             console.error("Error subiendo imagen:", e)
  //           );
  //         }
  //         notificationService.success("Rol creado con éxito");
  //       }
  //       navigate("/seguridad/roles");
  //     } catch (error) {
  //       console.error("Error al guardar el rol:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   },
  // });

  // const handleDelete = () => {
  //   formik.resetForm();
  //   navigate(-1);
  // };

  // useEffect(() => {
  //   if (!isEdit && !formik.values.Role.Name) {
  //     formik.setFieldValue("Role.IsActive", true);
  //   }
  // }, []);

  // return {
  //   id,
  //   isEdit,
  //   loading,
  //   selectedImageFile,
  //   setSelectedImageFile,
  //   formik,
  //   handleDelete,
  //   role,
  //   API_URL,
  //   uploadFile,
  // };
};
