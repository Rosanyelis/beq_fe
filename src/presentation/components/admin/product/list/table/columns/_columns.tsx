import { ColumnDef } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/product/ModuleModel";
import {
  StatusCell,
  OrderList,
  SimpleInfoCell,
  SelectionHeader,
  ImageInfoCell,
  ActionsCell,
  SelectionCell,
  ArrayInfoCell,
  NumberInfoCell,
  BooleanInfoCell,
} from "./index";

export const columnsTable: ColumnDef<IListItem>[] = [
  {
    header: () => <SelectionHeader />,
    id: "selection",
    cell: (info) => <SelectionCell id={info.row.original.id} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Producto" />,
    id: "name",
    cell: (info) => <ImageInfoCell item={info.row.original} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Precio Compra" />,
    accessorKey: "cost_price",
    cell: (info) => <NumberInfoCell value={info.row.original.cost_price} format="currency" />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Precio Venta" />,
    accessorKey: "sale_price",
    cell: (info) => <NumberInfoCell value={info.row.original.sale_price} format="currency" />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Código" />,
    accessorKey: "code",
    cell: (info) => <SimpleInfoCell title={info.row.original.code} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Descripción" />,
    accessorKey: "description",
    cell: (info) => (
      <SimpleInfoCell 
        title={info.row.original.description ? 
          (info.row.original.description.length > 50 
            ? `${info.row.original.description.substring(0, 50)}...` 
            : info.row.original.description) 
          : "-"} 
      />
    ),
  },
  {
    header: (props) => <OrderList tableProps={props} title="Categorías" />,
    accessorKey: "category",
    cell: (info) => <ArrayInfoCell items={info.row.original.category} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Subcategorías" />,
    accessorKey: "subcategory",
    cell: (info) => <ArrayInfoCell items={info.row.original.subcategory} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Colores" />,
    accessorKey: "color",
    cell: (info) => <ArrayInfoCell items={info.row.original.color} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Talla/Tamaño" />,
    accessorKey: "size_or_capacity",
    cell: (info) => <SimpleInfoCell title={info.row.original.size_or_capacity} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Peso (g)" />,
    accessorKey: "weight_grams",
    cell: (info) => (
      <NumberInfoCell 
        value={info.row.original.weight_grams} 
        format="number"
        suffix=" g"
      />
    ),
  },
  {
    header: (props) => <OrderList tableProps={props} title="Materiales" />,
    accessorKey: "material",
    cell: (info) => <ArrayInfoCell items={info.row.original.material} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Tipo Personalización" />,
    accessorKey: "customization_type",
    cell: (info) => <ArrayInfoCell items={info.row.original.customization_type} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Personalizable" />,
    accessorKey: "customizable",
    cell: (info) => <BooleanInfoCell value={info.row.original.customizable} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="URL" />,
    accessorKey: "url",
    cell: (info) => (
      <SimpleInfoCell 
        title={info.row.original.url ? 
          (info.row.original.url.length > 30 
            ? `${info.row.original.url.substring(0, 30)}...` 
            : info.row.original.url) 
          : "-"} 
      />
    ),
  },
  {
    header: (props) => <OrderList tableProps={props} title="Proveedores" />,
    accessorKey: "supplier",
    cell: (info) => <ArrayInfoCell items={info.row.original.supplier} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Proveedores Alternos" />,
    accessorKey: "alternate_supplier",
    cell: (info) => <ArrayInfoCell items={info.row.original.alternate_supplier} maxItems={2} />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Tiempo Prod. (días)" />,
    accessorKey: "production_time_days",
    cell: (info) => (
      <NumberInfoCell 
        value={info.row.original.production_time_days} 
        format="number"
        suffix=" días"
      />
    ),
  },
  {
    header: (props) => <OrderList tableProps={props} title="MOQ" />,
    accessorKey: "moq",
    cell: (info) => <NumberInfoCell value={info.row.original.moq} format="number" />,
  },
  {
    header: (props) => <OrderList tableProps={props} title="Stock" />,
    accessorKey: "stock",
    cell: (info) => <NumberInfoCell value={info.row.original.stock} format="number" />,
  },

  // {
  //   header: (props) => <OrderList tableProps={props} title="Precio Volumen" />,
  //   accessorKey: "volume_price",
  //   cell: (info) => {
  //     const volumePrice = info.row.original.volume_price;
  //     if (!volumePrice || (Array.isArray(volumePrice) && volumePrice.length === 0)) {
  //       return <SimpleInfoCell title="-" />;
  //     }
  //     if (Array.isArray(volumePrice)) {
  //       const prices = volumePrice.slice(0, 2).map(
  //         (vp) => `${vp.units} unid: ${new Intl.NumberFormat("es-PE", {
  //           style: "currency",
  //           currency: "PEN",
  //         }).format(vp.price)}`
  //       );
  //       const remaining = volumePrice.length - 2;
  //       return (
  //         <div className="d-flex flex-column align-items-center">
  //           {prices.map((price, idx) => (
  //             <span key={idx} className="fs-7">{price}</span>
  //           ))}
  //           {remaining > 0 && (
  //             <span className="badge badge-light-info fs-7">+{remaining} más</span>
  //           )}
  //         </div>
  //       );
  //     }
  //     return <SimpleInfoCell title="-" />;
  //   },
  // },
  {
    header: (props) => <OrderList tableProps={props} title="Imagen Principal" />,
    accessorKey: "main_image",
    cell: (info) => (
      <SimpleInfoCell 
        title={info.row.original.main_image ? 
          (info.row.original.main_image.length > 30 
            ? `${info.row.original.main_image.substring(0, 30)}...` 
            : info.row.original.main_image) 
          : "-"} 
      />
    ),
  },
  // {
  //   header: (props) => <OrderList tableProps={props} title="Imágenes Secundarias" />,
  //   accessorKey: "secondary_images",
  //   cell: (info) => <ArrayInfoCell items={info.row.original.secondary_images} maxItems={2} />,
  // },
  {
    header: (props) => <OrderList tableProps={props} title="Estado" />,
    accessorKey: "status",
    cell: (info) => <StatusCell status={info.row.original.status} />,
  },
  // {
  //   header: (props) => <OrderList tableProps={props} title="Estado Producto" />,
  //   accessorKey: "product_state",
  //   cell: (info) => <BooleanInfoCell value={info.row.original.product_state} />,
  // },
  // {
  //   header: (props) => <OrderList tableProps={props} title="Precio" />,
  //   accessorKey: "price",
  //   cell: (info) => <NumberInfoCell value={info.row.original.price} format="currency" />,
  // },
  {
    header: (props) => <OrderList tableProps={props} title="Opciones" />,
    id: "actions",
    cell: (info) => <ActionsCell item={info.row.original} />,
  },
];
