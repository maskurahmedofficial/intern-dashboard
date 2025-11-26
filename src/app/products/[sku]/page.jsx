// "use client";

import ProductDetails from "@/components/products/ProductDetails";

const ProductDetailsPage = async ({ params }) => {
  const id = await params;
  const sku = id?.sku
  return <ProductDetails product={{ sku }} />;
};

export default ProductDetailsPage;
