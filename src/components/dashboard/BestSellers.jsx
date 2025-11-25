import { FiMoreVertical } from "react-icons/fi";

const bestSellers = [
  {
    name: "Esther Howard",
    brand: "Louis Vuitton",
    amount: "$446.61",
    sales: "985 sales",
    badge: "bg-rose-100 text-rose-500",
  },
  {
    name: "Wade Warren",
    brand: "Binford Ltd.",
    amount: "$404.27",
    sales: "875 sales",
    badge: "bg-orange-100 text-orange-500",
  },
  {
    name: "Cameron Williamson",
    brand: "MasterCard",
    amount: "$396.84",
    sales: "630 sales",
    badge: "bg-amber-100 text-amber-500",
  },
  {
    name: "Jenny Wilson",
    brand: "Pizza Hut",
    amount: "$351.02",
    sales: "563 sales",
    badge: "bg-cyan-100 text-cyan-500",
  },
  {
    name: "Leslie Alexander",
    brand: "Apple",
    amount: "$351.02",
    sales: "563 sales",
    badge: "bg-indigo-100 text-indigo-500",
  },
  {
    name: "Kristin Watson",
    brand: "Starbucks",
    amount: "$351.02",
    sales: "563 sales",
    badge: "bg-fuchsia-100 text-fuchsia-500",
  },
];

const BestSellers = () => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-gray-400">Best Sellers</p>
        <FiMoreVertical className="text-gray-500" />
      </div>

      <div className="mt-4 space-y-4">
        {bestSellers.map((seller) => (
          <div key={seller.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${seller.badge}`}>
                <span className="text-xs font-bold uppercase">
                  {seller.name.slice(0, 1)}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{seller.name}</p>
                <p className="text-xs text-gray-500">{seller.brand}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{seller.amount}</p>
              <p className="text-xs text-gray-500">{seller.sales}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSellers;
