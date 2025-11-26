"use client";

import { FiHome, FiChevronRight } from "react-icons/fi";
import { MdOutlineViewList, MdOutlineGridView } from "react-icons/md";
import { neoCard, neoInset, neoRaised } from "../dashboard/neoStyles";

const viewButtons = [
  { id: "list", label: "List", icon: <MdOutlineViewList size={18} /> },
  { id: "grid", label: "Grid", icon: <MdOutlineGridView size={18} /> },
];

const ProductsHeader = ({ viewMode, onChangeView }) => {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-gray-900">All Products</h1>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <FiHome size={14} />
            Home
          </span>
          <FiChevronRight size={12} />
          <span className="text-indigo-600 font-medium">All Products</span>
        </div>
      </div>
      <div className={`flex overflow-hidden rounded-full ${neoCard}`}>
        {viewButtons.map((btn) => {
          const active = viewMode === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => onChangeView(btn.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition cursor-pointer ${
                active ? `${neoInset} text-indigo-600` : `${neoRaised} text-slate-600 hover:shadow-[8px_8px_18px_rgba(200,205,217,0.55),-8px_-8px_18px_rgba(255,255,255,0.96)]`
              }`}
            >
              {btn.icon}
              {btn.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductsHeader;
