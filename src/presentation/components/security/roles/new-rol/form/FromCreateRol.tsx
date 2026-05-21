import { FC } from "react";
import Notice from "../../../../../../presentation/components/shared/Notice";
import ImageUploadField from "../../../../../../presentation/components/shared/ImageUploadField";
import FormFooter from "../../../../../../presentation/components/shared/FormFooter";
import { InputField } from "../../../../shared/InputField";
import { TextAreaField } from "../../../../../../presentation/components/shared/TextAreaField";
import clsx from "clsx";
import { useRoleForm } from "../../../../../../presentation/hooks/role/useRoleForm";

const FromCreateRol: FC = () => {
  return null
//   const {
//     // id,
//     // isEdit,
//     // loading,
//     // setSelectedImageFile,
//     // formik,
//     // handleDelete,
//     // role,
//   } = useRoleForm();

//   return (
//     <div className="card mb-5 mb-xl-10">
//       <div className="card-header border-0 cursor-pointer">
//         <div className="card-title m-0">
//           <h1 className="fw-bolder m-0">
//             {isEdit ? "Editar Rol" : "Crear Rol"}
//           </h1>
//         </div>
//       </div>

//       <div id="kt_account_profile_details">
//         <form onSubmit={formik.handleSubmit} noValidate className="form">
//           <div className="card-body border-top p-9">
//             {/* Foto */}
//             {/* <ImageUploadField
//               label="Foto de perfil"
//               name="Role.ImageAttachmentUrl"
//               // value={formik.values.Role.ImageAttachmentUrl}
//               onChange={(value) =>
//                 formik.setFieldValue("Role.ImageAttachmentUrl", value)
//               }
//               onClear={() =>
//                 formik.setFieldValue("Role.ImageAttachmentUrl", "")
//               }
//               id={id}
//               entity="roles"
//               onFileSelected={setSelectedImageFile}
//               isEdit={isEdit}
//             /> */}

//             <div className="row g-6">
//               <InputField
//                 id="nameRol"
//                 name="Role.Name"
//                 label="Nombre"
//                 placeholder="Nombre"
//                 formik={formik}
//                 colClass="col"
//                 required
//                 onKeyPress={(event: React.KeyboardEvent<HTMLInputElement>) => {
//                   const charCode = event.which || event.keyCode;
//                   if (
//                     !(charCode > 64 && charCode < 91) &&
//                     !(charCode > 96 && charCode < 123) &&
//                     !(charCode === 32) &&
//                     ![
//                       193, 201, 205, 211, 218, 209, 225, 233, 237, 243, 250,
//                       241,
//                     ].includes(charCode)
//                   ) {
//                     event.preventDefault();
//                   }
//                 }}
//               />
//               <TextAreaField
//                 id="descripcion"
//                 name="Role.Description"
//                 label="Descripción"
//                 placeholder="Descripción"
//                 formik={formik}
//                 height="200px"
//               />

//               {/* Estado - Select */}
//               <div className="mb-6">
//                 <label className="col-form-label text-muted fw-bold fs-4">
//                   Estado
//                 </label>
//                 <select
//                   name="Role.IdentityStatusId"
//                   // value={formik.values.Role.IdentityStatusId ?? ""}
//                   onChange={(e) =>
//                     formik.setFieldValue(
//                       "Role.IdentityStatusId",
//                       Number(e.target.value)
//                     )
//                   }
//                   onBlur={() =>
//                     formik.setFieldTouched("Role.IdentityStatusId", true)
//                   }
//                   className={clsx(
//                     "form-select form-select-lg form-select-solid",
//                     // {
//                     //   "is-invalid":
//                     //     formik.touched.Role?.IdentityStatusId &&
//                     //     formik.errors.Role?.IdentityStatusId,
//                     // },
//                     // {
//                     //   "is-valid":
//                     //     formik.touched.Role?.IdentityStatusId &&
//                     //     !formik.errors.Role?.IdentityStatusId,
//                     // }
//                   )}
//                 >
//                   <option value="" disabled>
//                     Seleccione estado
//                   </option>
//                   <option value={1}>Activo</option>
//                   <option value={2}>Inactivo</option>
//                   <option value={3}>Bloqueado</option>
//                 </select>

//                 {/* {formik.touched.Role?.IdentityStatusId &&
//                   formik.errors.Role?.IdentityStatusId && (
//                     <div className="text-danger mt-2">
//                       {formik.errors.Role.IdentityStatusId}
//                     </div>
//                   )} */}
//               </div>

//               {/* {role && (
//                 <Notice
//                   createdBy={role.CreatedByName}
//                   createdAt={role.CreatedAt}
//                   editedAt={role.LastModified}
//                   editedBy={role.LastModifiedByName}
//                 />
//               )} */}
//             </div>
//           </div>

//           {/* @ts-ignore */}
//           <FormFooter handleDelete={handleDelete} loading={loading}  />
//         </form>
//       </div>
//     </div>
//   );
// };
}
export { FromCreateRol };
