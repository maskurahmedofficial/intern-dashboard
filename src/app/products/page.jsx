"use client";

import { useMemo, useState } from "react";
import ProductsHeader from "@/components/products/ProductsHeader";
import ProductList from "@/components/products/ProductList";
import ProductGridCard from "@/components/products/ProductGridCard";
import { neoCard, neoInset, neoRaised } from "@/components/dashboard/neoStyles";

const productImages = ["/watch.svg"];

const products = Array.from({ length: 30 }, (_, idx) => ({
  name: "Cubitt Smart Watch",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit,",
  sku: `FROX-13${560 + idx}`,
  price: "576.28",
  status: "Active",
  inventory: "556",
  rating: 5,
  sold: "186",
  image: productImages[idx % productImages.length],
}));

const itemsPerPage = 10;

const ProductsPage = () => {
  const [viewMode, setViewMode] = useState("list");
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage));

  const pagedProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return products.slice(start, start + itemsPerPage);
  }, [page]);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const goToPage = (num) => {
    setPage(Math.min(Math.max(num, 1), totalPages));
  };

  return (
    <section className="space-y-6 text-gray-800">
      <ProductsHeader viewMode={viewMode} onChangeView={setViewMode} />

      {viewMode === "list" ? (
        <ProductList products={pagedProducts} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {pagedProducts.map((product) => (
            <ProductGridCard key={product.sku} {...product} />
          ))}
        </div>
      )}

      <div className={`flex items-center justify-between px-4 py-3 rounded-2xl ${neoCard}`}>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Page</span>
          <strong className="text-gray-900">{page}</strong>
          <span>of {totalPages}</span>
        </div>
        <div className="flex items-center gap-2">
          {pageNumbers.map((num) => (
            <button
              key={num}
              onClick={() => goToPage(num)}
              className={`h-9 w-9 rounded-xl text-sm font-semibold transition cursor-pointer ${
                num === page
                  ? `${neoInset} text-indigo-600`
                  : `${neoRaised} text-gray-700 hover:shadow-[8px_8px_18px_rgba(200,205,217,0.55),-8px_-8px_18px_rgba(255,255,255,0.96)]`
              }`}
            >
              {num}
            </button>
          ))}
          <button
            onClick={() => goToPage(page + 1)}
            className={`h-9 px-4 rounded-xl text-sm font-semibold text-gray-700 cursor-pointer ${neoRaised} disabled:opacity-50`}
            disabled={page === totalPages}
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;
