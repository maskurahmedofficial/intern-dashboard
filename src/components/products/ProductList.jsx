import { FiChevronDown } from "react-icons/fi";
import ProductItem from "./ProductItem";

const columnsTemplate =
  "110px 2fr 120px 110px 130px 90px 120px 120px 40px";

const headers = [
  "Image",
  "Name",
  "SKU",
  "Price",
  "Status",
  "QTY",
  "Rating",
  "Sales",
  "",
];

const ProductList = ({ products }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div
        className="grid items-center bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 border-b border-slate-200"
        style={{ gridTemplateColumns: columnsTemplate }}
      >
        {headers.map((label, idx) => (
          <div
            key={label}
            className={`flex items-center gap-1 ${idx === headers.length - 1 ? "justify-end" : ""}`}
          >
            <span>{label}</span>
            {label && idx !== headers.length - 1 ? (
              <FiChevronDown size={12} className="text-slate-400" />
            ) : null}
          </div>
        ))}
      </div>

      <div className="space-y-3 px-3 pb-4">
        {products.map((product) => (
          <ProductItem key={product.sku} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
