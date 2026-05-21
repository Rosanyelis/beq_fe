import { useMemo } from "react";
import { useReactTable, Row, getCoreRowModel } from "@tanstack/react-table";
import { CustomHeaderColumn } from "./columns/CustomHeaderColumn";
import { CustomRow } from "./columns/CustomRow";
import { rolesColumns } from "./columns/_columns";
import { Role } from "../../../../../../domain/models/security/roleModel";
import { RolesListPagination } from "../components/pagination/RolesListPagination";
import { KTCardBody } from "../../../../../../_metronic/helpers";
import { ListLoading } from "../../../../../../presentation/components/shared/ListLoading";
import {
  useQueryResponseData,
  useQueryResponseLoading,
} from "../../../../../context/security/role";

const RolesTable = () => {
  const users = useQueryResponseData();
  const isLoading = useQueryResponseLoading();
  const data = useMemo(() => users, [users]);
  const columns = useMemo(() => rolesColumns, []);
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <KTCardBody className="py-4">
        <div className="table-responsive">
          <table
            id="kt_table_users"
            className="table align-middle fs-6 gy-5 dataTable no-footer"
          >
            <thead>
              {table.getHeaderGroups().map((columnGroup) => (
                <tr
                  key={columnGroup.id}
                  className="text-start text-muted fw-bolder fs-5 text-uppercase gs-0"
                >
                  {columnGroup.headers.map((header) => (
                    <CustomHeaderColumn key={header.id} header={header} />
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="text-gray-600 fw-bold">
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row: Row<Role>) => {
                  return <CustomRow key={row.id} row={row} />;
                })
              ) : (
                <tr>
                  <td colSpan={7}>
                    <div className="d-flex text-center w-100 align-content-center justify-content-center">
                      No se han encontrado registros
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {isLoading && <ListLoading itemName="Roles" />}
      </KTCardBody>
      <div className="card-footer">
        <RolesListPagination />
      </div>
    </div>
  );
};

export { RolesTable };
