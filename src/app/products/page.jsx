import ProductItem from "@/components/products/ProductItem";

const products = [
  {
    name: "Cubitt Smart Watch",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit,",
    sku: "FROX-13563",
    price: "578.26",
    status: "Active",
    inventory: "556",
    rating: 4,
    sold: "186",
    image: "/window.svg",
  },
];

const ProductsPage = () => {
  return (
    <section className="space-y-4 text-gray-800">
      {products.map((product) => (
        <ProductItem key={product.sku} {...product} />
      ))}
    </section>
  );
};

export default ProductsPage;
