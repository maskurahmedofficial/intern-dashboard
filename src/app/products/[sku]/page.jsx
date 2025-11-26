"use client";

import ProductDetails from "@/components/products/ProductDetails";

const ProductDetailsPage = ({ params }) => {
  const sku = params.sku;
  return <ProductDetails product={{ sku }} />;
};

export default ProductDetailsPage;
