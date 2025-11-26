import { FiChevronDown } from "react-icons/fi";
import ProductItem from "./ProductItem";
import { neoCard, neoRaised } from "../dashboard/neoStyles";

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
    <div className={`overflow-hidden rounded-3xl ${neoCard}`}>
      <div
        className={`grid items-center px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 ${neoRaised}`}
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
