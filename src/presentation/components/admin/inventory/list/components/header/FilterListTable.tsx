import { useEffect, useState, useRef } from "react";
// Helpers
import { initialQueryState, KTIcon, useDebounce } from "../../../../../../../_metronic/helpers/index.ts";
// Librerias
// Contexto # asegurate de usar el context correcto
import { useQueryRequest } from "../../../../../../context/admin/inventory/QueryRequestProvider.tsx";
// Componentes
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext.ts";
// utils
import { formatDateForBackendFilter } from "../../../../../../../../utils/formatDateForBackendFilter.ts";
// useCases
import generalUseCases from "../../../../../../../application/useCases/general/general.ts";
import { AutoCompleteInput } from "../../../../../shared/usePrimary/AutoCompleteInput.tsx";
// interfaces
import { IFilterState } from "../../../../../../../domain/models/generalModel.ts";
import { DatePickerField } from "../../../../../shared/usePrimary/DatePickerField.tsx";
import { useQuery } from "@tanstack/react-query";
import VR from "../../../../../../../application/useCases/general/general.ts";
import { getSelectedStoreId } from "../../../../../../../app/components/StoreSelector";
export const FilterListTable = () => {
  // Contexto para los filtros
  const { updateState } = useQueryRequest();

  // componente para las notificaciones
  const { notificationService } = useAlertContext();

  // Estados de búsqueda y filtros
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const [isActive, setIsActive] = useState<IFilterState>({ value: null, name: "" });
  const [category, setCategory] = useState<IFilterState>({ value: null, name: "" });
  const [brand, setBrand] = useState<IFilterState>({ value: null, name: "" });
  const [model, setModel] = useState<IFilterState>({ value: null, name: "" });
  const [store, setStore] = useState<IFilterState>({ value: null, name: "" });
  const [warehouse, setWarehouse] = useState<IFilterState>({ value: null, name: "" });
  const [inventarioTipoOrigen, setInventarioTipoOrigen] = useState<IFilterState>({ value: null, name: "" });
  const [inventarioTipoDocumento, setInventarioTipoDocumento] = useState<IFilterState>({ value: null, name: "" });
  const [inventarioDocumento, setInventarioDocumento] = useState<IFilterState>({ value: null, name: "" });

  const [onlyLast, setOnlyLast] = useState<IFilterState>({ value: null, name: "" });
  const [totalGlobal, setTotalGlobal] = useState<IFilterState>({ value: null, name: "" });
  // Estado para el buscador avanzado
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] = useState<boolean>(false);

  // Debounce para el buscador, retarda la ejecución de la función
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const { data: brandsList } = useQuery({
    queryKey: ["brands"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_brand"),
  });
  const { data: categoriesList } = useQuery({
    queryKey: ["categories"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_category_product"),
  });
  const { data: modelsList } = useQuery({
    queryKey: ["models"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_model"),
  });
  const { data: storesList } = useQuery({
    queryKey: ["stores"],
    queryFn: () => VR.getStoresListUseCase(),
  });
  const { data: warehousesList } = useQuery({
    queryKey: ["warehouses"],
    queryFn: () => VR.getWarehousesListUseCase(Number(store.value)),
    enabled: !!Number(store.value),
  });
  const { data: inventarioTipoOrigenList } = useQuery({
    queryKey: ["inventarioTipoOrigen"],
    queryFn: () => VR.getInventarioTipoOrigenListUseCase(),
  });
  const { data: inventarioTipoDocumentoList } = useQuery({
    queryKey: ["inventarioTipoDocumento"],
    queryFn: () => VR.getInventarioTipoDocumentoListUseCase(),
  });
  const { data: inventarioDocumentoList } = useQuery({
    queryKey: ["inventarioDocumento"],
    queryFn: () => VR.getInventarioDocumentoListUseCase(),
  });

  // Validación de fechas
  useEffect(() => {
    const { dateStart, dateFinish } = dateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      setDateState({ ...dateState, dateFinish: null });
    }
  }, [dateState]);

  // Ref para rastrear si la tienda fue preseleccionada automáticamente
  const autoSelectedStoreRef = useRef<number | string | null>(null);

  // Preseleccionar tienda desde localStorage solo en el value del select
  useEffect(() => {
    if (!storesList || store.value !== null) return; // Solo si no hay valor ya establecido
    const savedStoreId = getSelectedStoreId();
    if (!savedStoreId) return;
    const matched = storesList.find(
      (s: any) => String(s.prefix_id) === String(savedStoreId)
    );
    if (matched) {
      // Usar el mismo valor que se usa en las opciones del select (item.id o item.prefix_id)
      const valueToUse = (matched as any).id ?? matched.prefix_id;
      autoSelectedStoreRef.current = valueToUse;
      setStore({ value: valueToUse, name: matched.name || `ID: ${valueToUse}` });
    }
  }, [storesList]);

  // Aplicar filtro automáticamente cuando se preselecciona la tienda
  useEffect(() => {
    if (store.value && autoSelectedStoreRef.current === store.value) {
      // Aplicar el filtro con el valor actualizado
      updateState({
        searchTerm: debouncedSearchTerm,
        filter: {
          isActive: isActive.value !== null ? (isActive.value == "1" ? true : false) : null,
          startDate: formatDateForBackendFilter(dateState.dateStart),
          endDate: formatDateForBackendFilter(dateState.dateFinish),
          categoryId: category.value,
          brandId: brand.value,
          modelId: model.value,
          storeId: store.value,
          warehouseId: warehouse.value,
          inventarioTipoOrigenId: inventarioTipoOrigen.value,
          inventarioTipoDocumentoId: inventarioTipoDocumento.value,
          inventarioDocumentoId: inventarioDocumento.value,
          onlyLast: onlyLast.value !== null ? (onlyLast.value == "1" ? true : false) : null,
          totalGlobal: totalGlobal.value !== null ? (totalGlobal.value == "1" ? true : false) : null,
        },
        ...initialQueryState,
      });
      // Limpiar la referencia para que no se ejecute de nuevo
      autoSelectedStoreRef.current = null;
    }
  }, [store.value]);

  // Handlers
  const handleMainSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value === "") clearAllFilters();
  };

  const handleDateChange = (dates: string, type: string) => {
    setDateState({ ...dateState, [type]: dates[0] });
  };

  // aqui se envian los filtros al backend
  const handleSubmit = () => {
    // debes entrar a src\_metronic\helpers\crud-helper\models.ts y agregar los filtros que desees
    updateState({
      searchTerm: debouncedSearchTerm,
      filter: {
        isActive: isActive.value !== null ? (isActive.value == "1" ? true : false) : null,
        startDate: formatDateForBackendFilter(dateState.dateStart),
        endDate: formatDateForBackendFilter(dateState.dateFinish),
        categoryId: category.value,
        brandId: brand.value,
        modelId: model.value,
        storeId: store.value,
        warehouseId: warehouse.value,
        inventarioTipoOrigenId: inventarioTipoOrigen.value,
        inventarioTipoDocumentoId: inventarioTipoDocumento.value,
        inventarioDocumentoId: inventarioDocumento.value,
        onlyLast: onlyLast.value !== null ? (onlyLast.value == "1" ? true : false) : null,
        totalGlobal: totalGlobal.value !== null ? (totalGlobal.value == "1" ? true : false) : null,
      },
      ...initialQueryState,
    });
  };
  useEffect(() => {
    if (debouncedSearchTerm?.length === 0) return;
    handleSubmit();
  }, [debouncedSearchTerm]);
  const clearAllFilters = () => {
    setSearchTerm("");
    setDateState({ dateStart: null, dateFinish: null });
    setIsActive({ value: null, name: "" });
    setCategory({ value: null, name: "" });
    setBrand({ value: null, name: "" });
    setModel({ value: null, name: "" });
    setStore({ value: null, name: "" });
    setWarehouse({ value: null, name: "" });
    setInventarioTipoOrigen({ value: null, name: "" });
    setInventarioTipoDocumento({ value: null, name: "" });
    setInventarioDocumento({ value: null, name: "" });
    setOnlyLast({ value: null, name: "" });
    setTotalGlobal({ value: null, name: "" });
    updateState({
      searchTerm: "",
      filter: {
        isActive: null,
        startDate: "",
        endDate: "",
        categoryId: null,
        brandId: null,
        modelId: null,
        storeId: null,
        warehouseId: null,
        inventarioTipoOrigenId: null,
        inventarioTipoDocumentoId: null,
        inventarioDocumentoId: null,
        onlyLast: null,
        totalGlobal: null,
      },
      ...initialQueryState,
    });
  };

  const toggleAdvancedSearch = () => {
    setAdvancedSearchVisible(!isAdvancedSearchVisible);
  };


  return (
    <div className="card-title">
      <div style={{ marginTop: "2rem" }}>
        <div className="card-body d-md-flex align-items-center gap-4">
          <div className="d-flex align-items-center position-relative my-1">
            <KTIcon iconName="magnifier" className="fs-1 position-absolute ms-6" />
            <input
              type="text"
              className="form-control form-control-solid w-100 w-sm-250px w-lg-550px ps-14"
              placeholder="Buscar"
              value={searchTerm}
              onChange={handleMainSearchChange}
            />
            {searchTerm && (
              <button
                className="btn btn-icon btn-sm btn-active-light-primary position-absolute end-0 me-4"
                onClick={clearAllFilters}
              >
                <KTIcon iconName="cross" className="fs-2" />
              </button>
            )}
          </div>
          <h5
            className="text-gray-800 text-hover-primary user-select-none text-center mt-4"
            onClick={toggleAdvancedSearch}
            style={{ cursor: "pointer" }}
          >
            {isAdvancedSearchVisible ? "Ocultar búsqueda avanzada" : "Búsqueda avanzada"}
          </h5>
        </div>
      </div>

      {/* Búsqueda avanzada */}
      <div className={`advanced-search-container  ${isAdvancedSearchVisible ? "visible" : "hidden"} overflow-y-auto`}>
        <div className="card-body py-4 row my-1 gap-4">
          <div className="separator separator-dashed mt-2 mb-6"></div>
          {/* Filtro de categoría */}
          <AutoCompleteInput
            options={
              categoriesList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Categoría"
            value={category}
            onChange={setCategory}
          />
          {/* Filtro de marca */}
          <AutoCompleteInput
            options={
              brandsList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Marca"
            value={brand}
            onChange={setBrand}
          />
          {/* Filtro de modelo */}
          <AutoCompleteInput
            options={
              modelsList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Modelo"
            value={model}
            onChange={setModel}
          />

          {/* Filtro de tienda */}
          <AutoCompleteInput
            options={
              storesList?.map((item: any) => ({
                value: item.prefix_id,
                name: item.name,
              })) || []
            }
            label="Tienda"
            value={store}
            onChange={setStore}
          />
          {/* Filtro de almacen */}
          <AutoCompleteInput
            options={
              warehousesList?.map((item: any) => ({
                value: item.id,
                name: item.name,
              })) || []
            }
            label="Almacen"
            value={warehouse}
            onChange={setWarehouse}
          />
          {/* Filtro de tipo de origen */}
          <AutoCompleteInput
            options={
              inventarioTipoOrigenList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Tipo de origen"
            value={inventarioTipoOrigen}
            onChange={setInventarioTipoOrigen}
          />

          {/* Filtro de tipo de operación */}
          <AutoCompleteInput
            options={
              inventarioDocumentoList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Tipo de operación"
            value={inventarioDocumento}
            onChange={setInventarioDocumento}
          />
          <AutoCompleteInput
            options={
              generalUseCases.getActiveStatusListUseCase().map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Total Tiendas"
            value={totalGlobal}
            onChange={setTotalGlobal}
          />
          <AutoCompleteInput
            options={
              generalUseCases.getActiveStatusListUseCase().map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Solo última"
            value={onlyLast}
            onChange={setOnlyLast}
          />

          {/* Filtro de tipo de documento */}
          <AutoCompleteInput
            options={
              inventarioTipoDocumentoList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Tipo de documento"
            value={inventarioTipoDocumento}
            onChange={setInventarioTipoDocumento}
          />

          {/* Filtro de estado de activo o inactivo */}
          <AutoCompleteInput
            options={
              generalUseCases.getActiveStatusListUseCase().map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            } // donde `status` es tu lista de opciones
            label="Estado"
            value={isActive}
            onChange={setIsActive}
          />

          {/* Fecha inicio */}
          <DatePickerField
            label="Fecha inicio"
            value={dateState.dateStart}
            onChange={(dates: any) => handleDateChange(dates, "dateStart")}
          />

          {/* Fecha fin */}
          <DatePickerField
            label="Fecha fin"
            value={dateState.dateFinish}
            onChange={(dates: any) => handleDateChange(dates, "dateFinish")}
          />

          {/* Botones */}
          <div className="d-flex justify-content-end align-items-center my-4 gap-4">
            <button className="btn btn-light" onClick={clearAllFilters}>
              Limpiar filtros
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              Buscar
            </button>
          </div>

          <div className="separator separator-dashed mt-2 mb-6"></div>
        </div>
      </div>
    </div>
  );
};
