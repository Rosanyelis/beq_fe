import React from "react";
import TreeViewContainer from "../components/TreeData";
import Notice from "../../../../../../presentation/components/shared/Notice";
import FormFooter from "../../../../../../presentation/components/shared/FormFooter";
import { useProfileForm } from "../../../../../../presentation/hooks/profile/useProfileForm";

const FormCreateProfile: React.FC = () => {
  const { formik, isEdit, isExpanded, loading, toggleExpandAll, goBack } =
    useProfileForm();

  return (
    <div className="card">
      <form onSubmit={formik.handleSubmit}>
        <div className="card-header">
          <div className="card-title">
            <div className="d-flex align-items-center position-relative my-1">
              <input
                type="text"
                className={`form-control form-control-solid w-100 w-sm-250px w-lg-350px ps-8 me-3 ${
                  formik.touched.Profile?.Name && formik.errors.Profile?.Name
                    ? "is-invalid"
                    : ""
                }`}
                placeholder="Nombre"
                {...formik.getFieldProps("Profile.Name")}
              />
              {formik.touched.Profile?.Name && formik.errors.Profile?.Name ? (
                <div className="text-danger mt-1">
                  {formik.errors.Profile?.Name}
                </div>
              ) : null}
            </div>
          </div>
          <div className="card-toolbar">
            <button
              type="button"
              className="btn text-muted fw-bolder"
              onClick={toggleExpandAll}
            >
              CONTRAER ITEMS | EXPANDIR ITEMS
            </button>
          </div>
        </div>

        <div className="card-body">
          <TreeViewContainer
            isExpanded={isExpanded}
            selectedIds={formik.values.Profile.NavigationItemIds}
            onSelectionChange={(selectedIds) => {
              const numericIds = selectedIds.map((id) => Number(id));
              formik.setFieldValue("Profile.NavigationItemIds", numericIds);
            }}
          />
          {formik.touched.Profile?.NavigationItemIds &&
          formik.errors.Profile?.NavigationItemIds ? (
            <div className="text-danger fs-4 mt-1">
              {formik.errors.Profile?.NavigationItemIds}
            </div>
          ) : null}

       
        </div>
        {/* <FormFooter
          formik={formik}
          isEdit={isEdit}
          // handleDelete={() => {
          //   formik.resetForm();
          //   goBack();
          // }}
          loading={loading}
        /> */}
           {isEdit && (
            <Notice
              createdBy={formik.values.Profile.CreatedByName}
              createdAt={formik.values.Profile.CreatedAt}
              editedAt={formik.values.Profile.LastModified}
              editedBy={formik.values.Profile.LastModifiedByName}
            />
          )}
      </form>
    </div>
  );
};

export { FormCreateProfile };
