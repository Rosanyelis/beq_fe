import * as Yup from "yup";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useFormik } from "formik";
import {
  getProfileById,
  updateProfile,
  createProfile,
} from "../../../application/useCases/security/profile";
import {
  IProfileCreate,
  profileCreateInitValue,
  ProfilePayload,
} from "../../../domain/models/security/profileModel";
import { useAlertContext } from "../shared/useAlertContext";

export const useProfileForm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const { notificationService } = useAlertContext();

  const [data, setData] = useState<IProfileCreate>(profileCreateInitValue);
  const [isExpanded, setIsExpanded] = useState(true);
  const [loading, setLoading] = useState(false);

  const { data: profile } = useQuery({
    queryKey: ["profile-details", id],
    queryFn: () => getProfileById(id!),
    enabled: !!id,
  });

  useEffect(() => {
    if (profile && isEdit) {
      setData({
        Profile: {
          Id: profile.Id,
          Name: profile.Name || "",
          IsActive: profile.IsActive,
          NavigationItemIds: profile.NavigationItemIds || [],
          CreatedAt: profile.CreatedAt,
          CreatedByName: profile.CreatedByName,
          LastModified: profile.LastModified,
          LastModifiedByName: profile.LastModifiedByName,
        },
      });
    }
  }, [profile, isEdit]);

  const goBack = () => {
    navigate(-1);
  };

  const goToProfilesList = () => {
    navigate("/seguridad/perfiles");
  };

  const formik = useFormik<IProfileCreate>({
    initialValues: data ?? profileCreateInitValue,
    enableReinitialize: true,
    validationSchema: Yup.object({
      Profile: Yup.object({
        Name: Yup.string()
          .required("El nombre es requerido")
          .min(3, "El nombre debe tener al menos 3 caracteres"),
        NavigationItemIds: Yup.array()
          .min(1, "Debe seleccionar al menos un acceso")
          .required("Debe seleccionar al menos un acceso"),
      }),
    }),

    onSubmit: async (values) => {
      setLoading(true);
      try {
        const safeProfile = values.Profile ?? {
          Id: undefined,
          Name: "",
          IsActive: true,
          NavigationItemIds: [],
          CreatedAt: "",
          CreatedByName: "",
          LastModified: "",
          LastModifiedByName: "",
        };

        const payload: ProfilePayload = {
          Profile: safeProfile,
        };
        if (isEdit) {
          await updateProfile(payload);
          notificationService.success("Perfil actualizado con éxito");
        } else {
          await createProfile(payload);
          notificationService.success("Perfil creado con éxito");
        }

        goToProfilesList();
      } catch (error) {
        console.error("Error al guardar el perfil:", error);
        notificationService.error("Hubo un problema al guardar el perfil");
      } finally {
        setLoading(false);
      }
    },
  });

  const toggleExpandAll = () => {
    setIsExpanded((prev) => !prev);
  };

  return {
    formik,
    isEdit,
    isExpanded,
    loading,
    toggleExpandAll,
    goBack,
  };
};
