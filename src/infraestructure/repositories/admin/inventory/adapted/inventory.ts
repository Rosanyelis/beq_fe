import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/admin/inventory/ModuleModel";

export const inventoryAdapter = (
  inventory: ICreateModuleRequest | IUpdateModuleRequest
): ICreateModuleRequest | IUpdateModuleRequest => {
  return {
    inventario_tipo_origen_id: inventory.inventario_tipo_origen_id,
    status: inventory.status,
    fecha: inventory.fecha,
    inventario_tipo_documento_id: inventory.inventario_tipo_documento_id,
    inventario_documento_id: inventory.inventario_documento_id,
    articulo_id: inventory.articulo_id,
    inventario_tipo_operacion_id: inventory.inventario_tipo_operacion_id,
    cantidad: inventory.inventario_tipo_origen_id == 2 ? inventory.cantidad * -1 : inventory.cantidad,
    costo_unitario: inventory.costo_unitario,
    costo_total: inventory.costo_total,
    supplier_id: inventory.supplier_id,
    store_id: inventory.store_id,
    warehouse_id: inventory.warehouse_id,
    inventario_id: (inventory as IUpdateModuleRequest)?.inventario_id || 0,
  };
};
