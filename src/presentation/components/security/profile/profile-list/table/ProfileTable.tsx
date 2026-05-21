import { useMemo } from "react";
import { useReactTable, Row, getCoreRowModel } from "@tanstack/react-table";
import { CustomHeaderColumn } from "./columns/CustomHeaderColumn";
import { CustomRow } from "./columns/CustomRow";
import {
  useQueryResponseData,
  useQueryResponseLoading,
} from "../../../../../../presentation/context/security/profile";
import { profileColumns } from "./columns/_columns";
import { Profile } from "../../../../../../domain/models/security/profileModel";
import { ProfileListPagination } from "../components/pagination/ProfileListPagination";
import { KTCardBody } from "../../../../../../_metronic/helpers";
import { ListLoading } from "../../../../../../presentation/components/shared/ListLoading";

const ProfileTable = () => {
  const users = useQueryResponseData();
  const isLoading = useQueryResponseLoading();
  const data = useMemo(() => users, [users]);
  const columns = useMemo(() => profileColumns, []);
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
                table.getRowModel().rows.map((row: Row<Profile>) => {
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
        {isLoading && <ListLoading itemName="Perfiles" />}
      </KTCardBody>
      <div className="card-footer">
        <ProfileListPagination />
      </div>
    </div>
  );
};

export { ProfileTable };
