// librerías
import { useMemo } from "react";
import { useReactTable, Row, getCoreRowModel } from "@tanstack/react-table";
import { KTCardBody } from "../../../../../../_metronic/helpers";

// componentes
import { ListPagination } from "../components/pagination/ListPagination";
import { ListLoading } from "../../../../shared/ListLoading";
import { columnsTable, CustomHeaderColumn, CustomRow } from "./columns/index";

// interfaces
import { IListItem } from "../../../../../../domain/models/admin/variableUnifere/ModuleModel";

// context
import {
  useQueryResponse,
  useQueryResponseData,
  useQueryResponseLoading,
} from "../../../../../context/admin/variableUnifere/QueryResponseProvider";

export const TableList = () => {
  const dataResponse = useQueryResponseData();
  const { query } = useQueryResponse();
  const isLoading = useQueryResponseLoading();

  // ✅ memoiza los datos para evitar recalculados innecesarios
  const data = useMemo(() => dataResponse ?? [], [dataResponse, query]);

  // ✅ las columnas no cambian
  const columns = useMemo(() => columnsTable, []);

  // ✅ configuración del react-table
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
                  className="text-center text-muted fw-bolder fs-5 text-uppercase gs-0"
                >
                  {columnGroup.headers.map((header) => (
                    <CustomHeaderColumn key={header.id} header={header} />
                  ))}
                </tr>
              ))}
            </thead>

            <tbody className="text-gray-600 fw-bold">
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row: Row<IListItem>) => (
                  <CustomRow key={row.id} row={row} />
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length}>
                    <div className="d-flex text-center w-100 align-content-center justify-content-center">
                      No se han encontrado registros
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {isLoading && <ListLoading itemName="Registros de Variable Unifere" />}
      </KTCardBody>

      <div className="card-footer">
        <ListPagination />
      </div>
    </div>
  );
};
