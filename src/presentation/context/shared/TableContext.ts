import { createContext, useContext } from "react";
import { ListViewContextProps, QueryRequestContextProps, QueryResponseContextProps } from "../../../_metronic/helpers";

export interface ITableList {
  handleFilter: () => void;
  handleFilterClearAll: () => void;
  renderFilters: () => JSX.Element;
}

export interface ITableActions {
  renderActions?: () => JSX.Element;
}

export interface ITableTitlebar {
  renderTitlebar?: () => JSX.Element;
  renderTitlebarModal?: () => JSX.Element;
  hideAdvancedSearch?: boolean;
}

export interface ITableDelete {
  handleDeleteOne: (id: number) => void;
  handleDeleteSelected: () => void;
  hideSelectDeleteToolbar?: boolean;
}

export interface ITableEdit {
  handleCreate: () => void;
  handleEdit: (id: number) => void;
  renderEditModal?: (id?: number) => JSX.Element;
  btnCreateText?: string;
}

export interface ITableQuery {
  useListView: () => ListViewContextProps;
  useQueryRequest: () => QueryRequestContextProps;
  useQueryResponse: () => QueryResponseContextProps<unknown>;
  useQueryResponseLoading: () => boolean;
}

interface ContextProps extends ITableQuery, ITableList, ITableDelete, ITableEdit, ITableActions, ITableTitlebar {}

export const TableContext = createContext<ContextProps>({
  useListView: function (): ListViewContextProps {
    throw new Error("Function not implemented.");
  },
  useQueryRequest: function (): QueryRequestContextProps {
    throw new Error("Function not implemented.");
  },
  useQueryResponse: function (): QueryResponseContextProps<unknown> {
    throw new Error("Function not implemented.");
  },
  useQueryResponseLoading: function (): boolean {
    throw new Error("Function not implemented.");
  },
  handleFilter: function (): void {
    throw new Error("Function not implemented.");
  },
  handleFilterClearAll: function (): void {
    throw new Error("Function not implemented.");
  },
  renderFilters: function (): JSX.Element {
    throw new Error("Function not implemented.");
  },
  handleDeleteOne: function (id: number): void {
    throw new Error("Function not implemented.");
  },
  handleDeleteSelected: function (): void {
    throw new Error("Function not implemented.");
  },
  handleCreate: function (): void {
    throw new Error("Function not implemented.");
  },
  handleEdit: function (id: number): void {
    throw new Error("Function not implemented.");
  },
});

export const useTableHeaderContext = () => useContext(TableContext);
